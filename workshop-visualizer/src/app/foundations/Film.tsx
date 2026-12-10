'use client';
import { useEffect, useRef } from 'react';
import * as T from 'three';

const mint = 0x9ee765, blue = 0x64c9ff, amber = 0xffb569, paper = 0xf4f4da;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };

function buildScene(id: string, step: number) {
  const scene = new T.Scene();
  scene.background = new T.Color(0x142727);
  const updates: ((t:number) => void)[] = [];
  scene.add(new T.HemisphereLight(0xfff9df, 0x77b4bd, 2));
  const light = new T.DirectionalLight(0xffefd4, 3.2);
  light.position.set(-4, 9, 6);
  scene.add(light);
  const grid = new T.GridHelper(60, 60, 0x31524c, 0x29423f);
  grid.position.y = -.04;
  scene.add(grid);

  function mesh(geometry:T.BufferGeometry, color:number, x:number, y:number, z=0) {
    const body = new T.Mesh(geometry, new T.MeshStandardMaterial({color, roughness:.45, metalness:.14}));
    body.position.set(x,y,z);
    scene.add(body);
    return body;
  }
  function box(x:number,y:number,w:number,h:number,d:number,color:number,z=0) {
    return mesh(new T.BoxGeometry(w,h,d),color,x,y,z);
  }
  function label(value:string,x:number,y:number,z=0) {
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 136;
    const ctx = canvas.getContext('2d')!;
    ctx.font='bold 72px system-ui'; ctx.textAlign='center'; ctx.textBaseline='middle';
    const width = Math.min(636,ctx.measureText(value).width+34);
    ctx.fillStyle='#10211e';ctx.fillRect((640-width)/2,10,width,116);
    ctx.fillStyle='#f3ffe9';ctx.fillText(value,320,68,600);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    const sprite=new T.Sprite(new T.SpriteMaterial({map:texture,depthTest:false}));
    sprite.scale.set(3.7,.79,1);sprite.position.set(x,y,z);sprite.renderOrder=5;scene.add(sprite);
    return sprite;
  }
  function travel(from:number,to:number,color:number,start=0,end=1) {
    const ball=mesh(new T.IcosahedronGeometry(.22,1),color,from,.6,1);
    updates.push(t=>{const p=ease((t-start)/(end-start));ball.position.set(from+(to-from)*p,.55+.7*Math.sin(Math.PI*p),1);ball.visible=t>=start;});
  }
  function station(x:number,name:string,type:'chip'|'data'|'page',color:number) {
    box(x,.12,2.3,.24,1.8,0x35514a);
    if(type==='data') {
      for(let i=0;i<3;i++) mesh(new T.CylinderGeometry(.8,.8,.31,40),color,x,.49+i*.36);
    } else if(type==='chip') {
      box(x,.62,1.5,.62,1.35,color);
      for(const sign of [-1,1]) for(let i=0;i<4;i++) box(x+sign*.83,.5,.37,.14,.13,paper,(i-1.5)*.29);
      box(x,.97,.83,.1,.72,0x324e47);
    } else {
      for(let i=0;i<3;i++) box(x,.38+i*.16,1.38,.12,1.16,color,-i*.1);
    }
    label(name,x,1.95);
  }
  function tokens(words:string[], mode:'split'|'append'|'join') {
    words.forEach((word,i)=>{
      const x=(i-(words.length-1)/2)*2;
      const body=box(x,.48,1.78,.85,1.25,i===words.length-1?mint:blue);
      const tag=label(word,x,.7,.94);
      updates.push(t=>{
        const p=ease((t-i*.095)/.48);
        const offset=mode==='append' && i===words.length-1 ? (1-p)*2.2 : 0;
        body.position.x=mode==='split'?x*(.69+.31*p):x;
        body.position.y=.48+offset+(mode==='join'?(1-p)*1.2:0);
        tag.position.set(body.position.x,body.position.y+.27,.94);
        body.visible=tag.visible=mode!=='append'||i!==words.length-1||t>.27;
      });
    });
  }
  function columns(names:string[],values:number[]) {
    names.forEach((name,i)=>{
      const x=(i-1)*2.6;
      const bar=box(x,0,1.5,1,1.35,[mint,blue,amber][i]);
      label(name,x,.25,1.5);
      updates.push(t=>{const h=.12+values[i]*3.9*ease((t-i*.08)/.64);bar.scale.y=h;bar.position.y=h/2;});
    });
  }
  if(id==='what-is-llm') {
    if(step===0) {
      station(-3,'Prompt','page',blue);
      for(let i=0;i<4;i++)box(-.7+i*.43,1,.16,1.65,1.65,i%2?mint:blue);
      label('Model',0,2.35);station(3,'Next token','page',mint);
      travel(-3,0,blue,0,.5);travel(0,3,mint,.5,1);
    } else if(step===1) tokens(['The','train','leaves','at'],'split');
    else if(step===2) columns(['noon','six','dawn'],[.55,.30,.15]);
    else tokens(['leaves','at','noon','.'],'append');
  } else if(id==='temperature') {
    if(step===0) tokens(['into','the','…'],'join');
    else columns(['station','valley','mist'],step===1?[.88,.09,.03]:[.51,.29,.20]);
  } else if(id==='agents') {
    station(-3,'Passenger','page',paper);station(0,'Model','chip',mint);station(3,'Timetable','data',blue);
    if(step===0) travel(-3,0,amber);
    else if(step===1) travel(0,3,amber);
    else { travel(3,0,blue,0,.5);travel(0,-3,mint,.5,1); }
  } else if(id==='rag') {
    station(-3,'Question','page',amber);station(0,'Handbook','data',blue);station(3,'Answer','page',mint);
    if(step<2) travel(-3,0,amber);
    if(step>0) travel(0,3,mint,step===1?.55:0,1);
  } else {
    const sequences:Record<string,string[][]>={
      'context-memory':[['Latest turn','Request','Model'],['Earlier turn','Request','Model'],['Summary','Recent turns','Model']],
      'system-prompts':[['Instruction','Context','Model'],['Question','Context','Model'],['2:20 PM','Model','14:20']],
      'prompt-writing':[['Help me','Model','Unclear task'],['Ticket','Task','Format'],['Ticket','Extract','14:20 · P3']],
      'hallucination':[['Model','Claim','Platform 7?'],['Claim','Timetable','Pending'],['Record','Model','Verified time']]
    };
    const names=sequences[id][step];
    station(-3,names[0],'page',amber);station(0,names[1],id==='hallucination'&&step===1?'data':'chip',blue);
    station(3,names[2],id==='context-memory'?'chip':'page',mint);
    travel(-3,0,amber,0,.5);travel(0,3,mint,.5,1);
  }
  return {scene,updates};
}

export default function Film({id,step,paused}:{id:string;step:number;paused:boolean}) {
  const host=useRef<HTMLDivElement>(null);
  const pause=useRef(paused);
  useEffect(()=>{pause.current=paused;},[paused]);
  useEffect(()=>{
    const el=host.current!;
    let renderer:T.WebGLRenderer;
    try { renderer=new T.WebGLRenderer({antialias:true,alpha:false}); } catch { el.hidden=true; return; }
    el.hidden=false;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    el.appendChild(renderer.domElement);
    const {scene,updates}=buildScene(id,step);
    const camera=new T.OrthographicCamera(-5,5,2.6,-2.6,.1,100);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let time=0, last=performance.now(), raf=0;
    function draw() {
      const t=reduced.matches?1:ease(time/4100);
      updates.forEach(update=>update(t));
      camera.position.set(2.2-.9*t,4.7,11.7);
      camera.lookAt(0,1,0);
      renderer.render(scene,camera);
    }
    function tick(now:number) {
      if(!pause.current)time+=Math.min(now-last,80);
      last=now;draw();
      if(time<4300&&!reduced.matches) raf=requestAnimationFrame(tick);
    }
    const resize=new ResizeObserver(()=>{
      const w=el.clientWidth,h=el.clientHeight;
      if(!w||!h)return;
      const half=Math.max(5.25,1.84*w/h);
      camera.left=-half;camera.right=half;camera.top=half*h/w;camera.bottom=-camera.top;
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw();
    });
    resize.observe(el);raf=requestAnimationFrame(tick);
    return ()=>{
      cancelAnimationFrame(raf);resize.disconnect();
      scene.traverse(obj=>{
        if(obj instanceof T.Mesh){obj.geometry.dispose();obj.material.dispose();}
        if(obj instanceof T.Sprite){obj.material.map?.dispose();obj.material.dispose();}
      });
      gridCleanup(scene);
      renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();
    };
  },[id,step]);
  return <div className="stage-film" ref={host} aria-hidden="true"/>;
}
function gridCleanup(scene:T.Scene){
  scene.traverse(obj=>{if(obj instanceof T.GridHelper){obj.geometry.dispose();obj.material.dispose();}});
}
