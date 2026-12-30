'use client'
import {useState,useRef} from 'react'
import incoming from './consultation.json'
import outgoing from './sales.json'
function Logo(){return <a className="logo" href="#top"><img src="/favicon.svg" alt="" width="37" height="37"/>SoyleKit</a>}
export default function Home(){
 const [index,change]=useState(0),[line,focus]=useState(6),[state,set]=useState(''),[year,toggle]=useState(false)
 const {dialogue,report:r}=[incoming,outgoing][index]
 const parts=dialogue.split('\n'), box=useRef<HTMLDivElement>(null)
 function highlight(i:number){focus(i);const el=box.current;if(el)el.scrollTop=Math.max(0,(el.children[i] as HTMLElement).offsetTop-90)}
 return <main id="top"><header><Logo/><nav><a href="#demo">Разборы</a><a href="#how">Как работает</a><a href="#price">Стоимость</a></nav><a className="btn dark" href="#request">Запросить демо</a></header>
 <section className="hero"><div className="intro"><b className="tag">ИИ-аналитик звонков для клиник</b>
 <h1>Почему пациент<br/>так и <em>не записался?</em></h1>
 <p>SoyleKit разбирает разговоры с пациентами и показывает, где администратор упустил возможность предложить запись.</p>
 <div className="actions"><a className="btn" href="#demo">Посмотреть разбор</a><a className="link" href="#request">Обсудить пилот</a></div></div>
 <div className="art"><img src="/phone.png" alt="Синяя телефонная трубка в облаках"/><a href="#demo" className="snippet"><span className="wave">{Array.from({length:37},(_,i)=><i key={i} style={{height:4+Math.abs(Math.cos(i*12.1)*Math.sin(i*2.4))*26}}/>)}<small>00:29</small></span>«Перезвоните в пятницу…»</a></div></section>
 <section id="demo"><b className="tag">Демо</b><h2>Два звонка. Два исхода.</h2><p>Программа оценила две учебные стенограммы. Выберите звонок и раскройте критерий. Если есть отметка времени, подсветится нужная реплика.</p>
 <div className="tabs">{['Без записи','Запись подтверждена'].map((s,i)=><button key={s} aria-pressed={i===index} onClick={()=>{change(i);focus(i?9:6);if(box.current)box.current.scrollTop=0}}>{s}</button>)}</div>
 <div className="demo"><div><h3>{index?'Обратный звонок':'Входящий звонок'} <small>{index?'01:07':'00:40'}</small></h3>
 <div className="scroll" tabIndex={0} ref={box}>{parts.map((p,i)=><div key={i} className={'chat '+(p.includes('_01')?'patient ':'')+(i===line?'selected':'')}><small>{p.slice(0,5)} · {p.includes('_01')?'Пациент':'Администратор'}</small>{p.slice(18)}</div>)}</div></div>
 <div className="result"><h3>Оценка разговора <strong>{r.score}/10</strong></h3><small>{r.score_reason}</small><p>{r.call_outcome}</p><b>Следующий шаг</b><p>{r.next_action}</p>
 <div className="checks" key={index}>{r.quality_checks.map(c=>{let i=parts.findIndex(p=>c.evidence.includes(p.slice(0,5)));return <details key={c.id} onToggle={e=>{if(e.currentTarget.open&&i>=0)highlight(i)}}><summary>{i>=0?parts[i].slice(0,5)+" · ":""}{c.label} <span>{c.status}</span></summary><p>{c.evidence}</p></details>})}</div>
 </div></div><p className="fine">Оценка относится к качеству беседы. Подтверждение записи в разговоре не означает визит или оплату.</p></section>
 <section id="how"><b className="tag">Как работает</b><h2>От записи звонка до обратной связи</h2><div className="steps">{[['Источник','Загрузите запись разговора. Для регулярного анализа обсудим подключение вашей телефонии и правила доступа.'],['Стенограмма','Система разделяет голоса и отмечает время реплик. Спорный фрагмент можно сверить с записью.'],['Разбор','Руководитель видит, как выяснили запрос, ответили на сомнения и согласовали следующий шаг. К каждому выводу можно вернуться на встрече с командой.']].map(([a,b])=><article key={a}><h3>{a}</h3><p>{b}</p></article>)}</div></section>
 <section id="price"><div><b className="tag">Для одной компании</b><h2>До 1 000 минут<br/>каждый месяц</h2><p>Расшифровка, оценка по критериям и разбор звонков. Индивидуальные интеграции рассчитываем отдельно.</p></div><div><div className="tabs">{['Месяц','Год −10%'].map((s,i)=><button key={s} aria-pressed={Number(year)===i} onClick={()=>toggle(!!i)}>{s}</button>)}</div><h2>{year?'1 717 200':'159 000'} ₸</h2><p>{year?'При предоплате за год · 143 100 ₸ в месяц':'Ежемесячная оплата'}</p><a href="#request" className="btn">Обсудить подключение</a></div></section>
 <section id="request"><div><h2>Посмотрите разбор вместе с нами</h2><p>На демонстрации покажем отчёт и обсудим вашу телефонию. Записи пациентов для знакомства не нужны.</p></div>
 {state==='ok'?<h3 role="status">Заявка получена. Свяжемся с вами по указанному номеру.</h3>:<form onSubmit={async e=>{e.preventDefault();let d=new FormData(e.currentTarget);set('wait');try{let resp=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(d),consent:d.has('consent'),source:new URLSearchParams(location.search).get('from')})});set(resp.ok&&(await resp.json()).ok?'ok':resp.status===400?'bad':'error')}catch{set('error')}}}>
 <label>Ваше имя<input name="name" autoComplete="name" required minLength={2} maxLength={60} placeholder="Алия"/></label><label>Телефон в Казахстане<input name="phone" autoComplete="tel" type="tel" required maxLength={24} placeholder="+7 700 000 00 00"/></label><input name="website" hidden tabIndex={-1}/><label className="consent"><input name="consent" type="checkbox" required/>Согласен на хранение имени и телефона в SoyleKit для связи по заявке на демо.</label>
 <button className="btn" disabled={state==='wait'}>{state==='wait'?'Отправляем…':'Запросить демо'}</button><div role="status">{state==='bad'?'Проверьте имя и номер телефона с кодом +7.':state==='error'?'Не удалось отправить. Попробуйте ещё раз или напишите в Instagram.':''}</div></form>}</section>
 <footer><Logo/><a href="https://www.instagram.com/soylekit.kz/">Написать в Instagram</a></footer></main>
}

