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
const features=[
['Телефония и записи','Принимайте записи из Kcell, загружайте аудиофайлы или готовый текст. Для другой АТС проверим доступ к записям и способ подключения.'],
['Қазақша + русский','Читайте диалог по ролям, даже когда клиент переключается между языками. В отчёте на русском остаются реплики на языке разговора. Сверяйте спорные места с аудио и правьте текст перед повторным анализом.'],
['Ваши правила оценки','Задайте критерии и их вес для продажи, консультации и поддержки. Добавьте базу знаний, цены и словарь компании. Смотрите, на каких репликах основана оценка и где данных недостаточно.'],
['Риски и причины отказа','Отличайте отказ из-за цены от неудобного времени или сомнений. Откройте звонок, проверьте цитату и посмотрите, какой следующий шаг обсудили.'],
['Контроль перезвонов','Соберите звонки, требующие продолжения, в список задач. Назначьте ответственного, укажите срок и обновляйте статус. Видно, когда клиент просил больше не звонить.'],
['Команда и филиалы','Сравнивайте сотрудников и филиалы за выбранный период. Следите за динамикой по неделям, находите повторяющиеся ошибки и примеры для обучения. Выгружайте звонки в CSV.'],
['Доступ и хранение','Разделите доступ руководителя и сотрудников. Настройте срок хранения и список слов для скрытия перед анализом.']
]
function Wave(){
 const [paused,pause]=useState(false)
 return <div className={'visual '+(paused?'paused':'')}>
 <div className="console"><div className="line"><b><i/> Разбор звонка</b><span>01 / 04</span></div>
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
export default function Home(){
 const [index,change]=useState(0),[state,set]=useState(''),[year,toggle]=useState(false)
 useEffect(()=>{
 if(!('IntersectionObserver' in window))return
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{rootMargin:'70px'})
 document.querySelectorAll('.rise').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');observer.observe(el)}})
 return ()=>observer.disconnect()
 },[])
 return <main id="top"><header><Logo/><nav><a href="#demo">Разборы</a><a href="#how">Возможности</a><a href="#price">Тарифы</a></nav><a className="btn dark" href="#request">Запросить демо ↗</a></header>
 <section className="hero"><div><b className="tag">ИИ-аналитика звонков • Казахстан</b>
 <h1>Звонки команды <em>под контролем</em></h1>
 <p>SoyleKit покажет, почему клиент отказался, кто обещал перезвонить и где менеджер не договорился о следующем шаге.</p>
 <div className="actions"><a className="btn" href="#demo">Открыть разбор ↓</a><a href="#price">От 78 000 ₸ в месяц</a></div>
 </div><Wave/></section>
 <div className="band"><div><b>Два языка. Один разговор.</b><span>SoyleKit разбирает смешанную казахско-русскую речь. Переключение между языками видно прямо в стенограмме.</span></div></div>
 <section id="demo" className="rise"><b className="tag">Интерактивный отчёт</b><h2>Что решили в конце звонка?</h2><p>Сравните четыре отчёта SoyleKit по учебным стенограммам. Это анализ текста, без проверки качества распознавания аудио.</p>
 <div className="tabs">{sectors.map((s,i)=><button key={s} aria-pressed={i===index} onClick={()=>change(i)}>{s}</button>)}</div><Report id={index} key={index}/></section>
 <section id="how" className="rise"><b className="tag">Для компаний с телефонией</b><h2>От записи до задачи менеджеру</h2>
 <div className="cards">{features.map(([t,d],i)=><article className="rise" key={t}><small>0{i+1} / 07</small><h3>{t}</h3><p>{d}</p></article>)}</div></section>
 <section id="price" className="rise"><b className="tag">Тарифы для одной компании</b><h2>Сколько звонков в месяц?</h2><div className="tabs">{['Месяц','Год  −10%'].map((s,i)=><button key={s} aria-pressed={year===!!i} onClick={()=>toggle(!!i)}>{s}</button>)}</div>
 <div className="plans" aria-live="polite">{[78000,133000].map((p,i)=><article key={i}><h3>До {i?'1 000':'500'} звонков в месяц</h3><div key={String(year)} className="money">{year?(i?'1 436 400':'842 400'):(i?'133 000':'78 000')} ₸</div><p>{year?'При оплате за год · '+(i?'119 700':'70 200')+' ₸ в месяц':'При ежемесячной оплате'}</p><a href="#request" className="btn">Обсудить подключение ↗</a></article>)}</div>
 <p className="note">Расчёт по количеству звонков. Индивидуальные интеграции и объём свыше 1 000 звонков обсудим отдельно.</p></section>
 <section id="request" className="rise"><div><h2>Покажем, как контролировать звонки вашей команды</h2><p>На демо разберём ваш сценарий и проверим, как подключить вашу телефонию. Записи клиентов для знакомства не нужны.</p></div>
 {state==='ok'?<h3 role="status">Заявка получена. Свяжемся с вами по указанному номеру.</h3>:<form onSubmit={async e=>{e.preventDefault();let d=new FormData(e.currentTarget);set('wait');try{let resp=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(d),consent:d.has('consent'),source:new URLSearchParams(location.search).get('from')})});set(resp.ok&&(await resp.json()).ok?'ok':resp.status===400?'bad':'error')}catch{set('error')}}}>
 <label>Ваше имя<input name="name" autoComplete="name" required minLength={2} maxLength={60} placeholder="Алия"/></label><label>Телефон в Казахстане<input name="phone" autoComplete="tel" type="tel" required maxLength={24} placeholder="+7 700 000 00 00"/></label><input name="website" hidden tabIndex={-1}/><label className="consent"><input name="consent" type="checkbox" required/>Согласен на хранение имени и телефона в SoyleKit для связи по заявке на демо.</label>
 <button className="btn" disabled={state==='wait'}>{state==='wait'?'Отправляем…':'Запросить демо'}</button><div role="status">{state==='bad'?'Проверьте имя и номер телефона с кодом +7.':state==='error'?'Не удалось отправить. Попробуйте ещё раз или напишите в Instagram.':''}</div></form>}


</section><footer><Logo/><a href="https://www.instagram.com/soylekit.kz/">Написать в Instagram ↗</a></footer></main>
}
