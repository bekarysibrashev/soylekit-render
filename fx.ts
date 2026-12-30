export default function fx(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const root=document.documentElement,$=(s:string)=>Array.from(document.querySelectorAll<HTMLElement>(s))
 root.classList.add('fx')
 const slides=$('.hero,#demo,#how,#price'),problem=document.querySelector<HTMLElement>('.problem')!,words=$('.problem span')
 // метки нужны, чтобы якорные ссылки работали с закреплёнными слайдами
 const marks=slides.filter(s=>s.id).map(s=>{const m=document.createElement('i');m.className='mark';s.before(m);return {m,id:s.id,s}})
 const click=(e:MouseEvent)=>{const a=(e.target as Element).closest('a[href^="#"]'),t=marks.find(x=>'#'+x.id===a?.getAttribute('href'));if(t){e.preventDefault();scrollTo({top:t.m.getBoundingClientRect().top+scrollY,behavior:'smooth'})}}
 const contact=document.querySelector<HTMLElement>('#request')!
 const dots=document.createElement('nav');dots.className='dots';dots.setAttribute('aria-label','Разделы')
 dots.innerHTML=marks.map(x=>`<a href="#${x.id}" aria-label="${x.s.querySelector('h2')?.textContent}"></a>`).join('');document.body.append(dots)
 const io=new IntersectionObserver(es=>es.forEach(e=>e.target.toggleAttribute('data-in',e.isIntersecting)),{rootMargin:'0px 0px -8% 0px'})
 $('section h2,section>.tag,section>p,.tabs,.cards article,.plans article,#request>*').forEach((el,i)=>{el.dataset.r='';el.style.setProperty('--d',(i%4)*90+'ms');io.observe(el)})
 let f=0
 const paint=()=>{f=0;const h=innerHeight
  root.classList.toggle('show-contact',scrollY>slides[0].offsetHeight*.72&&contact.getBoundingClientRect().top>h-64)
  slides.forEach(s=>{s.style.setProperty('--stick',Math.min(0,h-s.offsetHeight)+'px');const n=s.nextElementSibling;const next=n?.classList.contains('mark')?n.nextElementSibling:n
   s.style.setProperty('--out',String(next?Math.max(0,Math.min(1,1-next.getBoundingClientRect().top/h)):0))})
  const r=problem.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-h)))
  words.forEach((w,i)=>w.classList.toggle('lit',p*1.2>i/words.length))
  marks.forEach((x,i)=>{const a=x.m.getBoundingClientRect().top<h/2,b=marks[i+1];dots.children[i].classList.toggle('on',a&&(!b||b.m.getBoundingClientRect().top>=h/2))})}
 const go=()=>{f||=requestAnimationFrame(paint)}
 const move=(e:PointerEvent)=>{root.style.setProperty('--mx',String(e.clientX/innerWidth-.5));root.style.setProperty('--my',String(e.clientY/innerHeight-.5))}
 const ro=new ResizeObserver(go);ro.observe(document.body)
 addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('pointermove',move);document.addEventListener('click',click);go()
 return ()=>{cancelAnimationFrame(f);io.disconnect();ro.disconnect();dots.remove();marks.forEach(x=>x.m.remove());root.classList.remove('fx','show-contact');removeEventListener('scroll',go);removeEventListener('resize',go);removeEventListener('pointermove',move);document.removeEventListener('click',click)}
}
