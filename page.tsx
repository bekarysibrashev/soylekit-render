'use client'
import {useState,useRef,useEffect} from 'react'
import incoming from './consultation.json'
import outgoing from './sales.json'
import mixed from './mixed.json'
function Logo(){return <a className="logo" href="#top"><img src="/favicon.svg" alt="" width="36" height="36"/>SoyleKit</a>}
const sectors=['Недвижимость','Доставка','Клиника · входящий','Клиника · исходящий']
const cases=[...mixed,incoming,outgoing].map(({dialogue,report:r})=>{
 const lines=dialogue.split('\n').map(t=>t.replace(/^\[(\d\d:\d\d)\]/,'$1').replace('SPEAKER_00','Администратор').replace('SPEAKER_01','Пациент'))
 const checks='checks' in r?r.checks.map(c=>({label:c.label,status:c.status,evidence:c.explanation,idx:Number(c.source_line_ids[0]?.slice(1)||0)-1})):r.quality_checks.map(c=>({...c,idx:lines.findIndex(l=>c.evidence.includes(l.slice(0,5)))}))
 return {lines,checks,summary:r.summary,score:r.score,next:'next_step' in r?r.next_step:r.next_action,outcome:'outcome' in r?r.outcome:r.call_outcome}
})
function Report({id}:{id:number}){
 const {lines,checks,summary,score,next,outcome}=cases[id]
 const [active,set]=useState(id===0?5:id===1?4:0)
 const box=useRef<HTMLDivElement>(null)
 function highlight(i:number){if(i<0||!box.current)return;set(i);box.current.scrollTop=(box.current.children[i] as HTMLElement).offsetTop-45}
 useEffect(()=>highlight(active),[])
 return <div className="report"><div><div className="line"><h3>Разговор</h3><small>{id<2?'KZ + RU':'RU'}</small></div>
 <div className="scroll" ref={box} tabIndex={0}>{lines.map((l,i)=><div className={'chat '+(active===i?'selected':'')} key={i}><small>{l.split(': ').shift()}</small>{l.slice(l.indexOf(': ')+2)}</div>)}</div></div>
 <div><div className="line"><h3>Выводы ИИ</h3><b className="score">{score?score+'/10':'Без балла'}</b></div><p>{summary}</p><div className="action"><small>СЛЕДУЮЩИЙ ШАГ</small>{next}</div>
 {!score&&<p className="note">Часть критериев не подтверждена репликами. Данных для общей оценки недостаточно.</p>}
 <p className="note">Раскройте критерий, чтобы увидеть основание.</p>
 {checks.map((c,i)=><details key={i} onToggle={e=>{if(e.currentTarget.open)highlight(c.idx)}}><summary>{c.label} <span>{c.status}</span></summary><p>{c.evidence}</p>{c.idx>=0&&<blockquote>{lines[c.idx]}</blockquote>}</details>)}</div></div>
}
function WhatsApp({children,topic='Хочу посмотреть демо SoyleKit и обсудить подключение телефонии.',variant=''}:{children:React.ReactNode,topic?:string,variant?:string}){
 return <a className={'btn wa '+variant} target="_blank" rel="noopener noreferrer" href={'https://wa.me/77067164849?text='+encodeURIComponent('Здравствуйте! '+topic)}>
 <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 17a9.5 9.5 0 1 1 3.2 3L2 21.5Z" stroke="currentColor" strokeWidth="1.9"/><path fill="currentColor" d="M8 6.8c.5-.1.9 0 1.1.6l1 2c.2.4-.1.8-.8 1.6.9 1.6 1.9 2.5 3.7 3.2l1.2-1.4c.2-.2.5-.2.9 0l2.1 1c.5.3.3 1.6-.2 2.1-1.1 1.3-2.5 1.4-4.9.2C9 14.8 6.6 11.6 6.5 9.4 6.4 8.2 7.3 7 8 6.8Z"/></svg>{children}</a>
}
function useFlow(){useEffect(()=>{
 const flow=document.querySelector<HTMLElement>('.flow')!,scenes=Array.from(flow.querySelectorAll<HTMLElement>('.sc')),bar=flow.querySelector<HTMLElement>('.bar i')!
 const calm=matchMedia('(prefers-reduced-motion: reduce), (max-height: 600px)').matches
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15})
 document.querySelectorAll('.rv').forEach(e=>io.observe(e))
 if(calm)return ()=>io.disconnect()
 flow.classList.add('live')
 const items=scenes.map(s=>Array.from(s.children) as HTMLElement[])
 let cur=0,f=0,last=0
 const tick=(t:number)=>{
  const target=Math.max(0,Math.min(1,-flow.getBoundingClientRect().top/(flow.offsetHeight-innerHeight)))
  const dt=last?Math.min(t-last,50):16;last=t
  cur+=(target-cur)*(1-Math.exp(-dt/110));const done=Math.abs(target-cur)<.0004;if(done)cur=target
  bar.style.transform='scaleX('+cur+')'
  scenes.forEach((s,i)=>{const d=cur*(scenes.length-1)-i,a=Math.abs(d),show=a<.75
   s.style.visibility=show?'visible':'hidden';if(!show)return
   const out=Math.max(0,Math.min(1,(a-.18)/.37)),e=out*out*(3-2*out)
   items[i].forEach((el,k)=>{el.style.opacity=String(1-e);el.style.transform='translate3d('+(-Math.sign(d)*e*(90+k*70))+'px,0,0)'})})
  f=done?0:requestAnimationFrame(tick);if(done)last=0}
 const go=()=>{f||=requestAnimationFrame(tick)}
 addEventListener('scroll',go,{passive:true});addEventListener('resize',go);go()
 return ()=>{cancelAnimationFrame(f);io.disconnect();flow.classList.remove('live');removeEventListener('scroll',go);removeEventListener('resize',go)}
},[])}
const faq=[['Нужно ли менять телефонию?','Подключаем Kcell, также можно загрузить аудио или текст. Для других АТС сначала проверим доступ к записям.'],['Понимает ли казахский?','Да, разбирает казахскую, русскую и смешанную речь. Цитаты остаются на языке оригинала.'],['Можно ли проверить выводы ИИ?','Да. Откройте критерий и увидите реплику, на которой основана оценка.'],['Можно ли задать свои правила?','Да: критерии и их вес, цены, словарь и базу знаний.'],['Кто видит записи?','Доступ руководителя и сотрудников разделён. Срок хранения и скрываемые слова настраиваются.']]
export default function Home(){
 const [index,change]=useState(0),[year,toggle]=useState(false)
 useFlow()
 return <main id="top"><header><Logo/><nav><a href="#demo">Пример</a><a href="#price">Цены</a><a href="#faq">Вопросы</a></nav><WhatsApp variant="dark">WhatsApp</WhatsApp></header>
 <div className="flow"><div className="pin"><div className="bar"><i/></div>
 <div className="sc"><h1>Узнайте, почему клиенты <em>не покупают</em></h1><p>SoyleKit разбирает звонки ваших менеджеров и показывает, кому перезвонить и что исправить. На казахском и русском.</p><div className="actions"><WhatsApp>Получить демо</WhatsApp></div></div>
 <div className="sc"><h2>Реклама привела звонок. Что было дальше?</h2><p>Клиент сказал «подумаю». Менеджер пообещал уточнить и забыл. Вы об этом не узнали, а деньги на рекламу уже потрачены.</p><p><b>Слушать каждый разговор самому некогда.</b></p></div>
 <div className="sc"><h2>Как это работает</h2><ol><li><b>Звонок попадает в SoyleKit</b>из Kcell или файлом</li><li><b>ИИ разбирает разговор</b>по вашим правилам оценки</li><li><b>Вы получаете итог</b>и задачу для менеджера</li></ol></div>
 <div className="sc"><h2>Вместо всей записи вы читаете это</h2><div className="card"><p>Клиент: «Бүгін үлгермеймін. Завтра после шести можно?»</p><p>Итог: время показа не согласовано.</p><b>Перезвонить сегодня до обеда. Ответственный: Айдана.</b></div><small>Учебный пример</small></div>
 <div className="sc"><h2>Что это даёт руководителю</h2><ul><li><b>Меньше забытых клиентов</b>перезвоны с ответственным и сроком</li><li><b>Понятные причины отказа</b>цена, время или сомнения</li><li><b>Видно, кого учить</b>частые ошибки и оценки по неделям</li></ul></div>
 </div></div>
 <section id="demo" className="rv"><h2>Посмотрите на готовый отчёт</h2><p>Выберите сферу. Это разборы учебных разговоров.</p><div className="tabs">{sectors.map((s,i)=><button key={s} aria-pressed={i===index} onClick={()=>change(i)}>{s}</button>)}</div><Report id={index} key={index}/></section>
 <section id="price" className="rv right"><h2>Сколько звонков у вас в месяц?</h2><div className="tabs">{['Месяц','Год −10%'].map((s,i)=><button key={s} aria-pressed={year===!!i} onClick={()=>toggle(!!i)}>{s}</button>)}</div>
 <div className="plans">{[78000,133000].map((v,i)=><article key={v}><h3>До {i?'1 000':'500'} звонков в месяц</h3><div className="money">{(year?v*12*.9:v).toLocaleString('ru-RU')} ₸</div><p>{year?'за год':'в месяц'}</p><WhatsApp topic={'Хочу обсудить тариф на '+(i?'1 000':'500')+' звонков, оплата за '+(year?'год':'месяц')+'.'}>Выбрать тариф</WhatsApp></article>)}</div><p>Больше 1 000 звонков или своя интеграция: обсудим отдельно.</p></section>
 <section id="faq" className="rv"><h2>Частые вопросы</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="request" className="rv right"><h2>Покажем, как это выглядит для вашего бизнеса</h2><p>Напишите, чем вы занимаетесь и какая у вас телефония.</p><WhatsApp>Написать в WhatsApp</WhatsApp></section>
 <div className="float"><WhatsApp>Получить демо</WhatsApp></div>
 <footer><Logo/><a href="https://www.instagram.com/soylekit.kz/">Instagram</a></footer></main>
}
