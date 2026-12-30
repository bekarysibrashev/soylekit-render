'use client'
import {useState,useRef,useEffect} from 'react'
import incoming from './consultation.json'
import outgoing from './sales.json'
import mixed from './mixed.json'
import fx from './fx'
function Logo(){return <a className="logo" href="#top"><img src="/favicon.svg" alt="" width="36" height="36"/>SoyleKit</a>}
const sectors=['Недвижимость','Доставка','Клиника · входящий','Клиника · исходящий']
const cases=[...mixed,incoming,outgoing].map(({dialogue,report:r})=>{
 const lines=dialogue.split('\n').map(t=>t.replace(/^\[(\d\d:\d\d)\]/,'$1').replace('SPEAKER_00','Администратор').replace('SPEAKER_01','Пациент'))
 const checks='checks' in r?r.checks.map(c=>({label:c.label,status:c.status,evidence:c.explanation,idx:Number(c.source_line_ids[0]?.slice(1)||0)-1})):r.quality_checks.map(c=>({...c,idx:lines.findIndex(l=>c.evidence.includes(l.slice(0,5)))}))
 return {lines,checks,summary:r.summary,score:r.score,next:'next_step' in r?r.next_step:r.next_action,outcome:'outcome' in r?r.outcome:r.call_outcome}
})
const features=[
['Телефония и записи','Подключите Kcell или загрузите аудио и текст. Для других АТС проверим доступ к записям.'],
['Қазақша + русский','Сверяйте реплики с аудио, правьте текст и запускайте анализ повторно. Цитаты сохраняют язык оригинала.'],
['Ваши правила оценки','Выберите критерии и их вес для продаж, консультаций и поддержки. Добавьте цены, словарь и базу знаний.'],
['Риски и причины отказа','Отличайте отказ из-за цены от неудобного времени или сомнений. Откройте звонок, проверьте цитату и посмотрите, какой следующий шаг обсудили.'],
['Контроль перезвонов','Назначайте ответственных, следите за сроками и статусом задач. Отдельно видны просьбы больше не звонить.'],
['Команда и филиалы','Сравнивайте оценки по неделям, находите частые ошибки и примеры для обучения. Выгружайте данные в CSV.'],
['Доступ и хранение','Разделите доступ руководителя и сотрудников. Настройте срок хранения и список слов для скрытия перед анализом.']
]
function Wave(){
 const [paused,pause]=useState(false)
 return <div className={'visual '+(paused?'paused':'')}>
 <div className="console"><div className="line"><b><i/> Разбор звонка</b><span>KZ · RU</span></div>
 <div className="ribbon"><span>Қазақша</span> ⇄ <span>Русский</span><button aria-label={paused?'Включить анимацию':'Приостановить анимацию'} onClick={()=>pause(!paused)}>{paused?'▶':'Ⅱ'}</button></div>
 <div className="wave" aria-hidden="true">{Array.from({length:87},(_,i)=><i key={i} style={{height:(5+Math.abs(Math.sin(i*.147)*Math.cos(i*.37)*Math.sin(i*1.77))*92)+'%',animationDelay:-i*.13+'s'}}/>)}<u/></div>
 <div className="ticks"><span>00:00</span><span>00:10</span><span>00:20</span><span>00:30</span><span>00:40</span></div>
 <div className="quote"><small>00:22　 КЛИЕНТ</small><p>«Бүгін үлгермеймін. Завтра после шести можно?»</p></div></div>
 <a className="tip" href="#demo"><strong>↗</strong><div><small>НУЖЕН ПЕРЕЗВОН</small><b>Показ квартиры не согласован</b><span>Клиент просит позвонить до обеда</span></div></a></div>
}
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
function useMotion(){
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const root=document.documentElement
  const track=document.querySelector<HTMLElement>('.story')!
  const stamp=document.querySelector<HTMLElement>('.stamp')!
  let elements=Array.from(document.querySelectorAll<HTMLElement>('.hero,.band,.report>div,.chat,.cards article,.plans article,#request,h2,.tabs,.action,details'))
  let frame=0
  function paint(){
   frame=0
   const h=innerHeight
   const clamp=(x:number)=>Math.max(0,Math.min(1,x))
   const max=root.scrollHeight-h
   const rect=track.getBoundingClientRect()
   const travel=rect.height-h
   const p=travel>0?clamp(-rect.top/travel):0
   const rows=elements.map(el=>el.getBoundingClientRect())
   root.style.setProperty('--page',String(clamp(scrollY/Math.max(max,1))))
   root.style.setProperty('--intro',String(clamp(scrollY/(h*.85))))
   track.style.setProperty('--progress',String(p))
   const step=p<.29?0:p<.68?1:2
   if(track.dataset.step!==String(step))track.dataset.step=String(step)
   const time=['00:22','00:31','00:36'][step];if(stamp.textContent!==time)stamp.textContent=time
   elements.forEach((el,i)=>{
    const r=rows[i]
    if(r.bottom<0||r.top>h+100)return
    const t=1-Math.pow(1-clamp((h-r.top)/Math.min(295,h*.41)),3)
    el.style.setProperty('--enter',String(t))
   })
  }
  function schedule(){if(!frame&&!media.matches)frame=requestAnimationFrame(paint)}
  function init(){root.classList.toggle('motion',!media.matches);schedule()}
  init()
  const observer=new ResizeObserver(schedule)
  const reportObserver=new MutationObserver(()=>{
   elements=elements.filter(e=>e.isConnected&&!e.closest('.report')).concat(Array.from(document.querySelectorAll<HTMLElement>('.report>div,.chat,.action,details')))
   schedule()
  })
  reportObserver.observe(document.getElementById('demo')!,{childList:true,subtree:true})
  observer.observe(document.body)
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  media.addEventListener('change',init)
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();reportObserver.disconnect();root.classList.remove('motion');window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);media.removeEventListener('change',init)}
 },[])
}
const scenes=[
 ['Запрос клиента','Клиент сменил язык','Откройте реплику и проверьте, на какое время клиент просит перенести показ.'],
 ['Вывод аналитика','Время не согласовали','Вместо прослушивания всего звонка прочитайте итог и найдите просьбу о перезвоне.'],
 ['Задача менеджеру','Кому перезвонить сегодня?','Поставьте задачу менеджеру, укажите срок и проверьте статус после звонка.']
]
function Story(){
 return <div className="story" data-step="0"><div className="stage"><div className="stepText"><div className="line"><small>Недвижимость · учебный звонок</small><a href="#demo">К отчёту ↓</a></div>
 <div className="rail"><i/></div>
 <div className="layers">{scenes.map(([label,title,body],i)=><div key={label} className={'scene s'+i}><small>0{i+1}　{label}</small><h3>{title}</h3><p>{body}</p></div>)}</div></div>
 <div className="desk"><div className="line"><Logo/><small className="stamp">00:22</small></div>
 <div className="layers">
 <div className="scene s0"><div className="bubble"><small>00:22 · Клиент</small>Бүгін үлгермеймін. <mark>Завтра после шести можно?</mark></div><div className="bubble answer"><small>00:27 · Менеджер</small>Завтра нужно уточнить у собственника.</div></div>
 <div className="scene s1"><small>Итог разговора</small><strong>{cases[0].summary}</strong><div className="bubble"><small>00:31 · Клиент</small>Жақсы, тогда перезвоните мне сегодня до обеда.</div></div>
 <div className="scene s2"><small>Пример задачи</small><strong>Уточнить время показа и перезвонить</strong>{[['Ответственный','Айдана'],['Срок','Сегодня до обеда'],['Статус','Ожидает звонка']].map(([a,b])=><div className="task" key={a}>{a}<b>{b}</b></div>)}</div>
 </div></div></div></div>
}
export default function Home(){
 const [index,change]=useState(0),[year,toggle]=useState(false)
 useMotion()
 useEffect(fx,[])
 return <main id="top"><header><Logo/><nav><a href="#demo">Разборы</a><a href="#how">Возможности</a><a href="#price">Тарифы</a></nav><WhatsApp variant="dark">WhatsApp</WhatsApp></header>
 <section className="hero"><div><b className="tag">ИИ-аналитика звонков • Казахстан</b>
 <h1>Звонки команды <em>под контролем</em></h1>
 <p>SoyleKit покажет, почему клиент отказался, кто обещал перезвонить и где менеджер не договорился о следующем шаге.</p>
 <div className="actions"><WhatsApp>Демо в WhatsApp</WhatsApp><a href="#price">От 78 000 ₸ в месяц</a></div>
 </div><Wave/></section>
 <div className="marquee" aria-hidden="true"><div>{[0,1].map(k=>['Почему отказался клиент?','Кто обещал перезвонить?','Где потерян следующий шаг?','Қазақша + русский'].map(t=><b key={k+t}>{t}</b>))}</div></div>
 <div className="problem"><h2>{'Клиент позвонил. Спросил цену. Сказал «подумаю». Кто ему перезвонит?'.split(' ').map((w,i)=><span key={i}>{w}</span>)}</h2></div>
 <div className="band"><div><b>Два языка. Один разговор.</b><span>SoyleKit разбирает смешанную казахско-русскую речь.</span></div></div>
 <Story/>
 <section id="demo" className="rise"><b className="tag">Интерактивный отчёт</b><h2>Что решили в конце звонка?</h2><p>Сравните четыре отчёта SoyleKit по учебным стенограммам.</p>
 <div className="tabs">{sectors.map((s,i)=><button key={s} aria-pressed={i===index} onClick={()=>change(i)}>{s}</button>)}</div><Report id={index} key={index}/></section>
 <section id="how" className="rise"><b className="tag">Для компаний с телефонией</b><h2>Что видит руководитель</h2>
 <div className="cards">{features.map(([t,d],i)=><article className="rise" key={t}><small>0{i+1} / 07</small><h3>{t}</h3><p>{d}</p></article>)}</div></section>
 <div className="closing"><section id="price" className="rise"><b className="tag">Тарифы для одной компании</b><h2>Сколько звонков в месяц?</h2><div className="tabs">{['Месяц','Год  −10%'].map((s,i)=><button key={s} aria-pressed={year===!!i} onClick={()=>toggle(!!i)}>{s}</button>)}</div>
 <div className="plans" aria-live="polite">{[78000,133000].map((p,i)=><article key={i}><h3>До {i?'1 000':'500'} звонков в месяц</h3><div key={String(year)} className="money">{year?(i?'1 436 400':'842 400'):(i?'133 000':'78 000')} ₸</div><p>{year?'При оплате за год · '+(i?'119 700':'70 200')+' ₸ в месяц':'При ежемесячной оплате'}</p><WhatsApp topic={'Хочу обсудить SoyleKit на '+(i?'1 000':'500')+' звонков в месяц. '+(year?'Интересует оплата за год со скидкой 10%.':'Интересует ежемесячная оплата.')}>Обсудить в WhatsApp</WhatsApp></article>)}</div>
 <p className="note">Расчёт по количеству звонков. Индивидуальные интеграции и объём свыше 1 000 звонков обсудим отдельно.</p></section>
 <section id="request"><div><h2>Разберём звонок вашей команды?</h2><p>Напишите, какой телефонией вы пользуетесь. Покажем отчёт на учебном примере и обсудим подключение.</p></div>
 <WhatsApp variant="dark">Написать в WhatsApp</WhatsApp></section>
 <div className="float"><WhatsApp>Демо в WhatsApp</WhatsApp></div>
 <footer><Logo/><a href="https://www.instagram.com/soylekit.kz/">Написать в Instagram ↗</a></footer></div></main>
}
