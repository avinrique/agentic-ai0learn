import { useEffect, useRef } from 'react';
import './source-illustration.css';

type Source = 'book' | 'code' | 'web';
type Pen = CanvasRenderingContext2D;
type Point = [number, number];

const descriptions = {
  book: 'An open book with printed lines on pages turning across its spine.',
  code: 'A laptop opens, types print("Hello"), and displays Hello.',
  web: 'Light moves through a cable on the seabed. Its binary digits rise and form a WWW globe.',
};
const width = 360;
const height = 192;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => { const n = clamp(v); return n * n * (3 - 2 * n); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function stroke(p: Pen, points: Point[], color: string, size: number) {
  p.beginPath();
  points.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y));
  p.strokeStyle = color;
  p.lineWidth = size;
  p.stroke();
}

function ellipse(p: Pen, x: number, y: number, rx: number, ry: number, color: string) {
  p.beginPath();
  p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  p.fillStyle = color;
  p.fill();
}

// Project a sheet as it bends around the spine. Ink follows the same surface.
function leaf(p: Pen, turn: number, depth: number, color: string, print: boolean) {
  const point = (u: number, v: number): Point => {
    const a = turn * Math.PI + .24 * Math.sin(turn * Math.PI) * (1 - u);
    return [180 + 106 * u * Math.cos(a) + (v - .5) * 37,
      78 + v * 83 - u * 12 - 5 * Math.sin(Math.PI * u) - 65 * u * Math.sin(a) + depth];
  };
  const edge: Point[] = [];
  for (let j = 0; j <= 20; j++) edge.push(point(j / 20, 0));
  for (let j = 20; j >= 0; j--) edge.push(point(j / 20, 1));
  p.beginPath();
  edge.forEach(([x,y], i) => i ? p.lineTo(x,y) : p.moveTo(x,y));
  p.closePath(); p.fillStyle = color; p.fill();
  p.lineWidth = .9; p.strokeStyle = '#866c4d'; p.stroke();
  if (!print) return;
  for (let line = 0; line < 7; line++) {
    const length = [.81,.89,.74,.84,.65,.84,.55][line];
    const row: Point[] = [];
    for (let j = 0; j <= 12; j++) row.push(point(mix(.13,length,j / 12),.16 + line * .1));
    stroke(p,row,line === 0 ? '#a26740' : '#b9a487',line === 0 ? 2.5 : 1.35);
  }
}

function book(p: Pen, seconds: number) {
  ellipse(p,183,159,131,13,'#b3a38755');
  for (const side of [1,0]) {
    leaf(p,side,9,'#214c46',false);
    for (const depth of [6,4,2]) leaf(p,side,depth,'#e5cda3',false);
    leaf(p,side,0,side ? '#f5e3bf' : '#fff3d7',true);
  }
  // A second sheet starts lifting before the first sheet lands.
  const phase = (seconds / 2.35) % 1;
  const turns = [phase,(phase + .5) % 1].map(t => smooth(t / .83)).sort((a,b) => b-a);
  for (const t of turns) {
    const shade = Math.round(250 - 36 * Math.sin(t * Math.PI));
    leaf(p,t,-1,'rgb('+shade+', '+(shade-13)+', '+(shade-41)+')',true);
  }
}

function rect(p: Pen, x: number, y: number, w: number, h: number, radius: number, color: string) {
  p.beginPath(); p.roundRect(x,y,w,h,radius); p.fillStyle=color; p.fill();
}

function code(p: Pen, seconds: number) {
  const unfold = smooth(seconds / .85);
  const typed = Math.floor(clamp((seconds - .85) / 1.6) * 14);
  ellipse(p,180,160,117,8,'#433b442b');
  p.save();
  p.translate(180,145);
  p.transform(1,0,-.24 * (1-unfold),.04 + .96 * unfold,0,0);
  rect(p,-97,-120,194,121,8,'#3c4655');
  rect(p,-90,-113,180,103,4,'#132a35');
  for (let i=0;i<3;i++) ellipse(p,-80+i*9,-103,2.5,2.5,['#ff9775','#ffce75','#83d3b4'][i]);
  p.font='bold 16px monospace'; p.fillStyle='#ffe8be';
  p.fillText('print("Hello")'.slice(0,typed),-80,-73);
  if (seconds < 2.75) rect(p,-80+p.measureText('print("Hello")'.slice(0,typed)).width,-87,2,16,0,'#fbba7a');
  if (seconds >= 2.75) {
    p.globalAlpha=smooth((seconds-2.75)/.35);
    stroke(p,[[-80,-59],[80,-59]],'#5b7479',1);
    p.fillStyle='#9ee4bf';p.fillText('› Hello',-80,-32);
  }
  p.restore();
  p.beginPath(); p.moveTo(83,144);p.lineTo(277,144);p.lineTo(298,155);p.quadraticCurveTo(299,160,290,160);p.lineTo(71,160);p.quadraticCurveTo(62,160,62,156);p.closePath();
  p.fillStyle='#6a7986';p.fill();
  stroke(p,[[147,149],[211,149]],'#adbac2',2);
}

const cableY = (u: number) => 120 + 27*Math.sin(u*Math.PI) + 9*Math.sin(3*u*Math.PI);
function globePoint(ring: number, u: number): Point {
  const a = u * 2 * Math.PI - Math.PI / 2;
  if (ring < 2) return [180 + (ring ? 32 : 65)*Math.cos(a),96+65*Math.sin(a)];
  const y = [68,96,124][ring-2];
  const half = Math.sqrt(65**2 - (y-96)**2);
  return [180 + (u*2-1)*half,y + (ring-3)*6*Math.sin(Math.PI*u)];
}
function web(p: Pen, seconds: number) {
  const lift = smooth((seconds-1.65)/1.95);
  const ink = smooth((seconds-3.18)/1.05);
  const ocean = 1 - smooth((seconds-1.9)/1.5);
  p.save();
  p.globalAlpha=ocean;
  const sea=p.createLinearGradient(0,40,0,175);sea.addColorStop(0,'#a2dcd8');sea.addColorStop(1,'#418491');
  p.beginPath();p.moveTo(0,48);
  for(let x=0;x<=360;x+=3)p.lineTo(x,48+3*Math.sin(x/14-seconds*1.6));
  p.lineTo(360,192);p.lineTo(0,192);p.closePath();p.fillStyle=sea;p.fill();
  const floor:Point[]=Array.from({length:73},(_,i)=>[i*5,cableY(i/72)+6]);
  p.beginPath();floor.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.lineTo(360,192);p.lineTo(0,192);p.closePath();p.fillStyle='#dfbe92';p.fill();
  const cable:Point[]=floor.map(([x,y])=>[x,y-6]);
  stroke(p,cable,'#254c56',9);stroke(p,cable,'#de9d59',4);
  p.fillStyle='#173b45';p.font='bold 14px sans-serif';
  p.fillText('Undersea cable',20,89);
  stroke(p,[[70,94],[84,103],[90,cableY(.25)-6]],'#27535a',1.5);
  for (let i=0;i<3;i++){
    const pos=(seconds*.48+i/3)%1;
    ellipse(p,360*pos,cableY(pos),5.4,3.2,'#fff4bc');
  }
  p.restore();
  for (let ring=0;ring<5;ring++) {
    const positions:Point[]=[];
    for(let i=0;i<=64;i++) positions.push(globePoint(ring,i/64));
    p.save();p.globalAlpha=ink;stroke(p,positions,'#174750',ring === 0 ? 4 : 2.8);p.restore();
    for(let j=0;j<12;j++) {
      const u=(j+.5)/12;
      const start=(u+ring*.11)%1;
      const [gx,gy]=globePoint(ring,u);
      const motion=smooth((lift-(j%3)*.04)/.92);
      p.save();
      p.globalAlpha=smooth((seconds-1.05-start*.5)/.48)*(1-ink);
      p.font='bold 14px monospace';p.textAlign='center';p.textBaseline='middle';p.fillStyle='#134e52';
      p.fillText((j+ring)%2 ? '1':'0',mix(start*350+5,gx,motion),mix(cableY(start),gy,motion)-18*Math.sin(Math.PI*motion));
      p.restore();
    }
  }
  p.save();p.globalAlpha=ink;
  rect(p,106,81,148,30,9,'#e2efe3');p.textAlign='center';p.textBaseline='middle';p.font='bold 31px sans-serif';p.fillStyle='#174750';p.fillText('WWW',180,98);
  p.restore();
}

const render = {book,code,web};
export default function SourceIllustration({source}:{source:Source}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas = ref.current;
    const p = canvas?.getContext('2d');
    if (!canvas || !p) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const started = performance.now();
    let frame = 0;
    function paint() {
      if (!canvas || !p) return;
      const seconds = motion.matches ? 5 : (performance.now()-started)/1000;
      p.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
      p.clearRect(0,0,width,height);
      p.lineCap='round';p.lineJoin='round';
      render[source](p,seconds);
      if (!motion.matches && (source==='book' || seconds<4.5)) frame=requestAnimationFrame(paint);
    }
    function refresh() {
      if (!canvas) return;
      cancelAnimationFrame(frame);
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width=Math.max(1,Math.round(canvas.clientWidth*scale));
      canvas.height=Math.max(1,Math.round(canvas.clientHeight*scale));
      paint();
    }
    const observer=new ResizeObserver(refresh);
    observer.observe(canvas);
    motion.addEventListener('change',refresh);
    refresh();
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();motion.removeEventListener('change',refresh);};
  },[source]);
  return <canvas ref={ref} width={width} height={height} className={'source-art source-art-'+source} role="img" aria-label={descriptions[source]}/>;
}
