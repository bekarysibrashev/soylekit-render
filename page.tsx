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
function Calc(){
 const [profit,set]=useState(40000),need=Math.ceil(78000/profit)
 return <section className="calc rv"><h2>Сколько продаж окупят подписку?</h2><label>Прибыль с одной продажи: <b>{profit.toLocaleString('ru-RU')} ₸</b><input type="range" min={5000} max={300000} step={5000} value={profit} onChange={e=>set(+e.target.value)}/></label><div className="big" key={need}>{need}</div><p>Столько дополнительных продаж в месяц покрывают тариф 78 000 ₸. Это расчёт сценария, а не гарантия роста.</p></section>
}
export default function Home(){
 const [index,change]=useState(0),[year,toggle]=useState(false)
 useFlow()
 return <main id="top"><header><Logo/><nav><a href="#demo">Пример</a><a href="#price">Цены</a><a href="#faq">Вопросы</a></nav><WhatsApp variant="dark">WhatsApp</WhatsApp></header>
 <section className="top"><div className="t-l"><h1><span>Вы платите за каждый лид.</span><span><em>А кто проверяет каждый звонок?</em></span></h1><p>SoyleKit разбирает разговоры менеджеров: почему клиент отказался, где сотрудник ошибся и кому нужно перезвонить. Қазақша и русский, даже в одном разговоре.</p><div className="actions"><WhatsApp topic="Хочу получить бесплатный аудит 5 звонков моей компании. Подскажите, как это сделать?">Бесплатный разбор 5 звонков</WhatsApp><a href="#demo">Как это выглядит</a></div><small>От 78 000 ₸ в месяц. Подключается Kcell.</small></div>
 <div className="mock"><div className="m-h"><b>Разбор звонка</b><span>пример</span></div><div className="eq" aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} style={{animationDelay:-(i*7%13)/10+'s'}}/>)}</div>{[['Клиент','Завтра после шести можно?'],['Риск','Время показа не согласовано'],['Задача','Перезвонить сегодня до обеда']].map(([k,v],i)=><div className="m-r" style={{animationDelay:i*1.4+.4+'s'}} key={k}><span>{k}</span>{v}</div>)}</div></section>
 <div className="flow"><div className="pin"><div className="bar"><i/></div>
 {[['Клиент сказал «дорого»','Как менеджер ответил на возражение?','Отказ из-за цены отмечен отдельно, с цитатой из разговора.'],['Менеджер обещал перезвонить','А кто-то это проконтролировал?','Задача с ответственным и сроком.'],['Клиент хотел купить','Ему предложили следующий шаг?','Видно, договорились ли о визите, оплате или повторном звонке.'],['Сотрудник нарушил скрипт','Где именно он ошибся?','Конкретный критерий и реплика, на которой основана оценка.']].map(([t,q,r])=><div className="sc" key={t}><h2>{t}</h2><p>{q}</p><div className="card"><small>Что вы увидите в SoyleKit</small><b>{r}</b></div></div>)}
 </div></div>
 <section className="lang rv"><h2>Клиенты говорят на двух языках. SoyleKit понимает оба</h2><div className="two"><div className="stag">{['Клиент: Сәлеметсіз бе! У вас рассрочка бар ма?','Менеджер: Иә, конечно, на 12 месяцев.','Клиент: Жақсы, тогда после работы подъеду.'].map(t=><div className="card" key={t}>{t}</div>)}</div><dl className="stag r">{[['Языки','казахский и русский'],['Интерес','рассрочка'],['Намерение','приехать после работы'],['Риск','время не согласовано'],['Что сделать','уточнить время визита']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div><small>Иллюстративный пример</small></section>
 <section id="demo" className="rv"><h2>Посмотрите на готовый отчёт</h2><p>Выберите сферу. Это разборы учебных разговоров.</p><div className="tabs">{sectors.map((s,i)=><button key={s} aria-pressed={i===index} onClick={()=>change(i)}>{s}</button>)}</div><Report id={index} key={index}/></section>
 <section className="rv"><h2>Узнаёте свой бизнес?</h2><div className="grid stag">{[['Недвижимость','договорённости о показах'],['Автосалоны','запись на тест-драйв'],['Клиники','запись пациентов'],['Образование','заявки на обучение'],['Интернет-магазины','возражения и заказы'],['Колл-центры','качество обслуживания'],['Строительство','расчёты и повторные контакты'],['Логистика','обращения и проблемы']].map(([k,v])=><div className="card" key={k}><b>{k}</b>{v}</div>)}</div></section>
 <Calc/>
 <section className="rv right"><h2>Ваши записи под контролем</h2><div className="grid stag">{[['Разный доступ','для руководителя и сотрудников'],['Срок хранения','вы настраиваете сами'],['Скрытие слов','по вашему списку перед анализом'],['Проверка выводов','по реплике из разговора']].map(([k,v])=><div className="card" key={k}><b>{k}</b>{v}</div>)}</div></section>
 <section id="price" className="rv right"><h2>Сколько звонков у вас в месяц?</h2><div className="tabs">{['Месяц','Год −10%'].map((s,i)=><button key={s} aria-pressed={year===!!i} onClick={()=>toggle(!!i)}>{s}</button>)}</div>
 <div className="plans">{[78000,133000].map((v,i)=><article key={v}><h3>До {i?'1 000':'500'} звонков в месяц</h3><div className="money">{(year?v*12*.9:v).toLocaleString('ru-RU')} ₸</div><p>{year?'за год':'в месяц'}, {i?133:156} ₸ за звонок при помесячной оплате и полном объёме</p><ul className="inc">{['Казахский и русский','Расшифровка и оценка','Причины отказов','Контроль перезвонов','Аналитика команды','Свои критерии'].map(x=><li key={x}>{x}</li>)}</ul><WhatsApp topic={'Хочу обсудить тариф на '+(i?'1 000':'500')+' звонков, оплата за '+(year?'год':'месяц')+'.'}>Выбрать тариф</WhatsApp></article>)}</div><p>Больше 1 000 звонков или своя интеграция: обсудим отдельно.</p></section>
 <section id="faq" className="rv"><h2>Частые вопросы</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="request" className="rv right"><h2>Бесплатно разберём 5 ваших звонков</h2><p>Покажем ошибки, работу с возражениями и договорённости без следующего шага. Подписку покупать не обязательно. Способ передачи записей согласуем заранее.</p><WhatsApp topic="Хочу получить бесплатный аудит 5 звонков моей компании. Подскажите, как это сделать?">Получить бесплатный аудит</WhatsApp></section>
 <div className="float"><WhatsApp topic="Хочу получить бесплатный аудит 5 звонков моей компании. Подскажите, как это сделать?">Бесплатный аудит</WhatsApp></div>
 <footer><Logo/><a href="https://www.instagram.com/soylekit.kz/">Instagram</a></footer></main>
}
