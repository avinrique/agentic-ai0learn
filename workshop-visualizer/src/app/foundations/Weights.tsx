'use client';
import { useEffect, useRef } from 'react';

export default function Weights({paused}:{paused:boolean}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const stopped=useRef(paused);
  useEffect(()=>{stopped.current=paused;},[paused]);
  useEffect(()=>{
    const el=canvas.current!,ctx=el.getContext('2d');
    if(!ctx)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let tick=0,last=performance.now(),animation=0;
    function paint(now:number){
      if(!stopped.current) tick+=Math.min(now-last,80)/1000;
      last=now;
      const t=reduced.matches?3:Math.min(tick,7);
      const w=el.clientWidth,h=el.clientHeight,dpr=Math.min(devicePixelRatio,2);
      if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);}
      ctx!.setTransform(dpr,0,0,dpr,0,0);ctx!.clearRect(0,0,w,h);
      const rings=Array.from({length:5},(_,i)=>Array.from({length:7},(_,j)=>{
        const a=j*Math.PI*2/7+i*.23+t*.3;
        return {x:w*(.12+i*.19+Math.cos(a)*.06),y:h*(.5+Math.sin(a)*.29),z:Math.cos(a)};
      }));
      rings.forEach((ring,i)=>ring.forEach((node,j)=>{
        const next=rings[i+1];
        if(next)for(const k of [j,(j+1)%7]){
          const target=next[k];
          ctx!.strokeStyle='rgba(215,174,253,.34)';ctx!.lineWidth=1;ctx!.beginPath();ctx!.moveTo(node.x,node.y);ctx!.lineTo(target.x,target.y);ctx!.stroke();
          const phase=t*1.2%5-i;
          if(phase>=0&&phase<=1){ctx!.fillStyle='#ffcf8d';ctx!.beginPath();ctx!.arc(node.x+(target.x-node.x)*phase,node.y+(target.y-node.y)*phase,2.4,0,2*Math.PI);ctx!.fill();}
        }
        ctx!.fillStyle=i%2?'#d7a1ff':'#ffcb92';ctx!.beginPath();ctx!.arc(node.x,node.y,2.4+node.z,0,Math.PI*2);ctx!.fill();
      }));
      if(!reduced.matches&&tick<7)animation=requestAnimationFrame(paint);
    }
    const resize=new ResizeObserver(()=>{cancelAnimationFrame(animation);paint(performance.now());});
    resize.observe(el);
    return ()=>{cancelAnimationFrame(animation);resize.disconnect();};
  },[]);
  return <canvas className="weights" ref={canvas} aria-label="An illustrative network of connected model weights"/>;
}
