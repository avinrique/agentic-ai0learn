'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type EncounterProps = {
  scene: 'conversation' | 'clock' | 'ticket';
  step: number;
  choice?: number;
};

function paintedFace(scene: EncounterProps['scene'], step: number, choice: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = scene === 'clock' ? 768 : 400;
  const ctx = canvas.getContext('2d')!;
  if (scene === 'clock') {
    const center = 384;
    ctx.fillStyle = '#fff2d5';
    ctx.fillRect(0, 0, 768, 768);
    ctx.translate(center, center);
    ctx.fillStyle = '#283d42';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI / 30);
      ctx.fillRect(i % 5 === 0 ? -6 : -2, -355, i % 5 === 0 ? 12 : 4, i % 5 === 0 ? 38 : 15);
      ctx.restore();
    }
    ctx.font = 'bold 68px system-ui';
    for (const hour of [12, 3, 6, 9]) {
      const angle = hour * Math.PI / 6;
      ctx.fillText(String(hour), Math.sin(angle) * 265, -Math.cos(angle) * 265);
    }
    for (const [angle, length, width] of [[70, 183, 24], [120, 269, 15]]) {
      ctx.save();
      ctx.rotate(angle * Math.PI / 180);
      ctx.fillRect(-width / 2, -length, width, length + 22);
      ctx.restore();
    }
    ctx.fillStyle = '#b8553e';
    ctx.beginPath();
    ctx.arc(0, 0, 23, 0, 2 * Math.PI);
    ctx.fill();
  } else if (scene === 'ticket' && step > 0) {
    ctx.fillStyle = '#fff0cb';
    ctx.fillRect(0, 0, 768, 400);
    ctx.fillStyle = '#913f35';
    ctx.fillRect(0, 0, 768, 65);
    ctx.fillStyle = '#fff1d3';
    ctx.font = 'bold 34px monospace';
    ctx.fillText('RAIL TICKET', 32, 46);
    ctx.fillStyle = '#292e36';
    ctx.font = 'bold 76px Georgia';
    ctx.fillText('River Express', 32, 170);
    if (step > 0 && choice === 1) {
      ctx.fillStyle = '#ffdb86';
      ctx.fillRect(30, 220, 208, 79);
      ctx.fillStyle = '#a9d9c2';
      ctx.fillRect(265, 220, 383, 79);
    }
    ctx.fillStyle = '#272837';
    ctx.font = 'bold 57px monospace';
    ctx.fillText('14:20', 43, 281);
    ctx.fillText('Platform 3', 275, 281);
    for (let x = 34; x < 712; x += 13) ctx.fillRect(x, 340, (x % 5) + 2, 34);
  } else {
    ctx.fillStyle = '#d8f2d6';
    ctx.fillRect(0, 0, 768, 400);
    ctx.fillStyle = '#213e3c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const words = scene === 'ticket' ? ['?'] : step === 0 ? ['···'] : step === 1 || choice === 1 ? ['River', 'Express'] : ['it?'];
    ctx.font = 'bold ' + (words.length === 1 ? 218 : 124) + 'px Georgia';
    words.forEach((word, i) => ctx.fillText(word, 384, words.length === 1 ? 188 : 119 + i * 135));
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function StationProp({ scene, step, choice = 0 }: EncounterProps) {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const world = new THREE.Scene();
    world.add(new THREE.HemisphereLight(0xfff8e7, 0x91acbf, 2.45));
    const light = new THREE.DirectionalLight(0xffecd0, 2.8);
    light.position.set(-4, 5, 8);
    world.add(light);

    const round = scene === 'clock';
    const width = scene === 'ticket' ? 2.7 : 2.1;
    const height = round ? 2.1 : width * 400 / 768;
    const bodyGeometry = round ? new THREE.CylinderGeometry(1.05, 1.05, .26, 68) : new THREE.BoxGeometry(width, height, .14);
    if (round) bodyGeometry.rotateX(Math.PI / 2);
    const rim = new THREE.MeshStandardMaterial({ color: round ? '#b48a52' : '#a18165', roughness: .62, metalness: round ? .45 : .1 });
    const group = new THREE.Group();
    group.add(new THREE.Mesh(bodyGeometry, rim));
    const texture = paintedFace(scene, step, choice);
    const faceGeometry = round ? new THREE.CircleGeometry(.95, 68) : new THREE.PlaneGeometry(width * .98, height * .97);
    const ink = new THREE.MeshBasicMaterial({ map: texture });
    const face = new THREE.Mesh(faceGeometry, ink);
    face.position.z = round ? .135 : .075;
    group.add(face);
    world.add(group);

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 20);
    camera.position.z = 7;
    const paint = () => renderer.render(world, camera);
    const layout = () => {
      const { width: w, height: h } = host.getBoundingClientRect();
      if (!w || !h) return;
      const aspect = w / h;
      const halfHeight = Math.max(1.22, (round ? 1.25 : width * .57) / aspect);
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      paint();
    };
    host.appendChild(renderer.domElement);
    host.dataset.ready = 'true';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const started = performance.now();
    const turn = (now: number) => {
      const progress = reduce.matches ? 1 : Math.min(1, (now - started) / 1050);
      const ease = 1 - Math.pow(1 - progress, 3);
      const angle = round ? -.25 : -.18;
      group.rotation.set(round ? .08 : -.1, angle + (1 - ease) * 1.15, (round ? .045 : .08) - (1 - ease) * .32);
      paint();
      if (progress < 1) raf = requestAnimationFrame(turn);
    };
    const observer = new ResizeObserver(layout);
    observer.observe(host);
    layout();
    turn(started);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      delete host.dataset.ready;
      renderer.domElement.remove();
      bodyGeometry.dispose();
      faceGeometry.dispose();
      ink.dispose();
      rim.dispose();
      texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [scene, step, choice]);

  const fallback = scene === 'clock' ? '2:20' : scene === 'ticket' ? (step === 0 ? '?' : 'River Express') : step === 0 ? '···' : step === 1 || choice === 1 ? 'River Express' : 'it?';
  return <div className="cl-held-prop" ref={mount}><span>{fallback}</span></div>;
}

export default function StationEncounter({ scene, step, choice = 0 }: EncounterProps) {
  const pose = scene === 'clock' ? 'show' : scene === 'ticket' && step === 0 ? 'ask' : 'pass';
  return <div className={'cl-encounter cl-' + pose + ' cl-object-' + scene} aria-hidden="true">
    <div className="cl-platform-floor"/>
    <div className="cl-figure cl-traveler"><Image unoptimized src="/foundations/mini-traveler.webp" alt="" width={512} height={512}/></div>
    <div key={scene + step + choice} className="cl-prop-motion"><StationProp scene={scene} step={step} choice={choice}/></div>
    <div className="cl-figure cl-conductor"><Image unoptimized src="/foundations/mini-conductor.webp" alt="" width={512} height={512}/></div>
  </div>;
}
