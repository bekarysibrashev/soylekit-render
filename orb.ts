// 3D-сфера «голоса»: точки на canvas, реагирует на курсор и прокрутку
export default function orb(){
 const hero=document.querySelector<HTMLElement>('.hero')!,c=document.createElement('canvas'),g=c.getContext('2d')!
 c.className='orb';c.setAttribute('aria-hidden','true');hero.prepend(c)
 const N=innerWidth<760?500:1100,pts=Array.from({length:N},(_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return [Math.cos(a)*r,y,Math.sin(a)*r]})
 let f=0,on=true,mx=0,my=0,w=0,h=0
 const size=()=>{const d=Math.min(devicePixelRatio,2);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)}
 const draw=(t:number)=>{if(!on){f=0;return}
  g.clearRect(0,0,w,h);const s=Math.min(1,scrollY/innerHeight),R=Math.min(w,h)*.42*(1+s*1.6),a=t*.00022+mx+s*3,b=.35+my
  for(const [x,y,z] of pts){const k=1+.16*Math.sin(y*7+t*.0022)*Math.sin(x*5+t*.0017),X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b),D=y*Math.sin(b)+Z*Math.cos(b),p=2.6/(2.6-D)
   g.globalAlpha=(.15+(D+1)*.35)*(1-s*.7);g.fillStyle=y>0?'#81fedc':'#7f93ff';g.fillRect(w*(w<760?.5:.72)+X*R*k*p,h*.5+Y*R*k*p,2.4*p,2.4*p)}
  f=requestAnimationFrame(draw)}
 const move=(e:PointerEvent)=>{mx=(e.clientX/innerWidth-.5)*1.2;my=(e.clientY/innerHeight-.5)*.8}
 const io=new IntersectionObserver(([e])=>{on=e.isIntersecting&&scrollY<innerHeight*1.2;if(on&&!f)f=requestAnimationFrame(draw)});io.observe(hero)
 const vis=()=>{on=scrollY<innerHeight*1.2;if(on&&!f)f=requestAnimationFrame(draw)}
 addEventListener('resize',size);addEventListener('pointermove',move);addEventListener('scroll',vis,{passive:true});size();f=requestAnimationFrame(draw)
 return ()=>{cancelAnimationFrame(f);io.disconnect();c.remove();removeEventListener('resize',size);removeEventListener('pointermove',move);removeEventListener('scroll',vis)}
}
