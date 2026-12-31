import {useState,useEffect,useRef} from 'react'
import mixed from './mixed.json'
import incoming from './consultation.json'
import outgoing from './sales.json'
const reports=[...mixed,...[incoming,outgoing].map(({dialogue,report:r})=>({
 dialogue:dialogue.replaceAll('SPEAKER_00','Администратор').replaceAll('SPEAKER_01','Пациент'),
 score:r.score*10,summary:r.summary,next_step:r.next_action,
 checks:r.quality_checks.map(c=>({...c,quote:'',explanation:c.evidence}))
}))]
export default function Home(){
 const [kk,K]=useState(false),[id,I]=useState(0),[pic,P]=useState(0),[tier,T]=useState(0),[annual,Y]=useState(false),[profit,F]=useState('30000'),[menu,M]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{K(location.search.includes('lang=kk'))
 const ob=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.add('show');ob.unobserve(i.target)}}))
 document.querySelectorAll('section:not(:first-child)').forEach(el=>ob.observe(el))
 return ()=>ob.disconnect()},[])
 useEffect(()=>{document.documentElement.lang=kk?'kk':'ru'},[kk])
 const t=(r:string,k:string)=>kk?k:r
 const nav=['demo','cabinet','price','audit'],labels=[t('Примеры','Мысалдар'),t('Кабинет','Кабинет'),t('Тарифы','Тарифтер'),t('Аудит','Талдау')]
 const screens=[t('Сводка','Шолу'),t('Звонки','Қоңыраулар'),t('Перезвоны','Қайта қоңырау')]
 const captions=[t('Сколько разговоров проверено и кому нужно перезвонить сегодня.','Қанша әңгіме тексерілді және бүгін кімге қайта қоңырау шалу керек.'),t('Сравните оценки сотрудников и откройте разговор для разбора.','Қызметкерлердің бағаларын салыстырып, әңгімені ашыңыз.'),t('Назначьте ответственного, поставьте срок и запишите результат.','Жауапты адамды тағайындап, мерзімін белгілеп, нәтижесін жазыңыз.')]
 const r=reports[id], lines=r.dialogue.split('\n'),price=[78000,133000][tier],cost=annual?price*0.9:price
 const money=(x:number)=>x.toLocaleString('ru-RU')+' ₸'
 const button=(source:string)=>{
 const topic=source==='price'?t('Хочу обсудить тариф на ','Тариф туралы білгім келеді. Айына ')+(tier?1000:500)+t(' звонков в месяц. ',' қоңырау. ')+(annual?t('Оплата за год.','Жылдық төлем.'):t('Помесячная оплата.','Ай сайынғы төлем.')):t('Хочу бесплатный разбор 5 звонков. Как безопасно передать записи?','5 қоңырауды тегін талдатқым келеді. Жазбаларды қалай қауіпсіз жіберуге болады?')
 return <a className="btn" href={'https://wa.me/77067164849?text='+encodeURIComponent(t('Здравствуйте! ','Сәлеметсіз бе! ')+topic)} target="_blank" rel="noopener noreferrer" onClick={()=>{window.dispatchEvent(new CustomEvent('whatsapp_click',{detail:{source,lang:kk?'kk':'ru'}}));navigator.sendBeacon?.('https://soylekit.onrender.com/click/'+source)}}>{source==='price'?t('Обсудить тариф','Тарифті талқылау'):t('Разобрать 5 звонков бесплатно','5 қоңырауды тегін талдау')} ↗</a>}
 const tabs=(a:string[],v:number,set:(i:number)=>void)=><div className="tabs">{a.map((x,i)=><button key={x} aria-pressed={v===i} onClick={()=>set(i)}>{x}</button>)}</div>
 return <><header><div><a className="logo" href="#top"><img src="/favicon.svg" width="34" alt=""/>SoyleKit</a>
 <nav className={menu?'open':''}>{nav.map((x,i)=><a key={x} href={'#'+x} onClick={()=>M(false)}>{labels[i]}</a>)}</nav>
 <button onClick={()=>{K(!kk);history.replaceState(null,'',location.pathname+(kk?'':'?lang=kk')+location.hash)}}>{kk?'Русский':'Қазақша'}</button>
 <button className="burger" aria-expanded={menu} onClick={()=>M(!menu)}>{menu?'×':t('Меню','Мәзір')}</button></div></header>
 <main id="top">
 <section className="hero grid"><div><small>{t('ИИ-аналитика звонков  /  Казахстан','Қоңырауларды ЖИ арқылы талдау  /  Қазақстан')}</small>
 <h1>{t('Где вы теряете клиентов','Клиенттен қай жерде айырылып жүрсіз')}<em>{t(' в звонках?','?')}</em></h1>
 <p>{t('SoyleKit покажет, кто не отработал отказ, кому обещали перезвонить и что исправить в следующем разговоре.','SoyleKit клиенттің қарсылығына кім жауап бермегенін, кімге қайта қоңырау шалу керегін және нені жақсартуға болатынын көрсетеді.')}</p>
 {button('hero')}<aside>WhatsApp · {t('без регистрации','тіркелусіз')}</aside></div>
 <a href="#demo" className="sample"><strong>ҚАЗ + РУС</strong> <span>{t('Один разговор','Бір әңгіме')}</span>
 <div className="wave">{Array.from({length:46},(_,i)=><i key={i} style={{height:10+Math.abs(Math.sin(i*.49)*Math.cos(i/9))*56,animationDelay:-i*.13+'s'}}/>)}</div>
 <blockquote>«Бүгін үлгермеймін. Завтра после шести можно?»</blockquote>
 <article><b>82<small>/100</small></b>{t('Уточнить время показа и перезвонить сегодня до обеда.','Көрсетілім уақытын нақтылап, бүгін түске дейін хабарласу.')}</article>
 {t('Открыть учебный отчёт','Оқу есебін ашу')} ↓</a></section>
 <section id="demo"><small>01 / {t('Примеры анализа','Талдау мысалдары')}</small><h2>{t('Два языка. Один разговор.','Екі тіл. Бір әңгіме.')}</h2>
 <p>{t('Клиент переходит с казахского на русский прямо в разговоре. В отчёте видно, о чём договорились.','Клиент әңгіме кезінде қазақ тілінен орыс тіліне ауысады. Есепте тараптардың келісімі көрінеді.')}</p>
 {tabs([t('Недвижимость','Жылжымайтын мүлік'),t('Доставка','Жеткізу'),t('Клиника · входящий','Клиника · кіріс'),t('Клиника · исходящий','Клиника · шығыс')],id,I)}
 <div className="grid panel" key={id}><div><strong>{t('Фрагмент разговора','Әңгіме үзіндісі')}</strong>
 {id===0&&<><audio controls preload="none" src="/demo.mp3"/><aside>{t('ИИ-озвучка учебного диалога','Оқу диалогын ЖИ дыбыстаған')}</aside></>}
 {lines.slice(id<2?2:0,id<2?5:3).map(l=><div className="line" key={l}>{l}</div>)}
 <details><summary>{t('Вся расшифровка','Толық мәтін')}</summary>{lines.map((l,i)=><p key={i}>{l}</p>)}</details></div>
 <div><b>{r.score}<small>/100</small></b><p>{r.summary}</p><strong>{t('Следующий шаг','Келесі қадам')}</strong><p>{r.next_step}</p>
 {r.checks.slice(2,3).map(c=><article key={c.label}>{c.explanation}</article>)}
 <details><summary>{t('Все критерии оценки','Барлық бағалау өлшемдері')}</summary>{r.checks.map(c=><p key={c.label}><strong>{c.label} · {c.status}</strong><br/>{c.explanation} {c.quote&&'«'+c.quote+'»'}</p>)}</details></div></div>
 <aside>{t('Аналитик проверил учебные диалоги. Первые два отчёта построены по тексту, не по аудио. Оценки приведены к шкале 0–100.','Оқу диалогтарын жүйе талдады. Алғашқы екі есеп аудиоға емес, мәтінге негізделген. Бағалар 0–100 шкаласына келтірілді. Есептер түпнұсқа тілінде.')}</aside></section>
 <section id="cabinet" className="grid"><div><small>02 / {t('Кабинет руководителя','Басшы кабинеті')}</small><h2>{t('Кому перезвонить сегодня?','Бүгін кімге хабарласу керек?')}</h2>{tabs(screens,pic,P)}<p>{captions[pic]}</p><aside>{t('Скриншоты рабочего кабинета с учебными данными','Оқу деректері бар кабинет скриншоттары')}</aside></div>
 <button className="shot" onClick={()=>dialog.current?.showModal()}><img key={pic} src={'/screen'+pic+'.jpg'} alt={screens[pic]}/>{t('Увеличить','Үлкейту')} ⤢</button>
 <dialog ref={dialog}><button onClick={()=>dialog.current?.close()}>{t('Закрыть','Жабу')} ×</button><div><img src={'/screen'+pic+'.jpg'} alt={screens[pic]}/></div></dialog></section>
<section id="price"><small>03 / {t('Стоимость','Бағасы')}</small><h2>{t('Сколько продаж покроют тариф?','Тарифті өтеу үшін қанша сату керек?')}</h2>
 <div className="panel grid"><div>{tabs([t('Ежемесячно','Ай сайын'),t('За год −10%','Жылына −10%')],+annual,i=>Y(!!i))}
 {[78000,133000].map((v,i)=><button className="plan" aria-pressed={i===tier} key={i} onClick={()=>T(i)}>{i?1000:500} {t('звонков','қоңырау')} <strong>{money(annual?v*.9:v)} / {t('мес','ай')}</strong></button>)}
 {annual&&<p>{t('За год одним платежом ','Жылдық бір төлем ')}{money(cost*12)}</p>}
 <p>{t('В обоих тарифах','Екі тарифте де')}</p>
 <ul>{(kk?['Әңгіме мәтіні','Сапа бағасы','Бас тарту себептері','Қайта қоңырау бақылауы','Топ бойынша шолу','Жеке бағалау өлшемдері']:['Расшифровка','Оценка качества','Причины отказов','Контроль перезвонов','Сводка по команде','Ваши критерии оценки']).map(x=><li key={x}>{x}</li>)}</ul>
 </div><div><label>{t('Прибыль с одной продажи, ₸','Бір сатудан түсетін пайда, ₸')}<input inputMode="numeric" value={profit} onChange={e=>F(e.target.value.replace(/\D/g,'').slice(0,10))}/></label>
 <b key={cost+profit} aria-live="polite">{+profit?Math.ceil(cost/+profit):'—'}</b><p>{t('дополнительных продаж в месяц для покрытия подписки','жазылымды өтеу үшін айына қажет қосымша сатылым саны')}</p>
 <aside>{t('Пример расчёта. Введите свою прибыль после переменных затрат. Рост продаж не гарантирован.','Есеп мысалы. Айнымалы шығындардан кейінгі пайдаңызды енгізіңіз. Сатылым өсіміне кепілдік берілмейді.')}</aside>{button('price')}</div></div></section>
 <section id="audit" className="grid"><div><small>04 / {t('Бесплатный аудит','Тегін талдау')}</small>
 <h2>{t('Что покажут ваши 5 звонков?','5 қоңырауыңыз нені көрсетеді?')}</h2>
 <p>{t('Напишите, чем занимаетесь и какой телефонией пользуетесь. Согласуем передачу записей, разберём пять разговоров и покажем, что улучшить.','Қызмет саласы мен телефония жүйесін жазыңыз. Жазбаларды беру жолын келісіп, бес әңгімені талдаймыз және нені жақсартуға болатынын көрсетеміз.')}</p>{button('audit')}</div>
 <div><details open><summary>{t('Подойдёт ли моей компании?','Компанияма жарай ма?')}</summary><p>{t('Для продаж, записи на услуги и поддержки. В недвижимости проверим, назначен ли показ, в клинике — предложено ли время, в доставке — решена ли проблема. Совместимость с вашей телефонией уточним до подключения.','Сату, қызметке жазылу және қолдау бөлімдеріне арналған. Пәтерді көрсету уақыты келісілді ме, клиникада уақыт ұсынылды ма, жеткізу мәселесі шешілді ме — тексереміз. Телефониямен үйлесімділікті алдын ала анықтаймыз.')}</p></details>
 <details><summary>{t('Как передать записи?','Жазбаларды қалай беруге болады?')}</summary><p>{t('В первом сообщении не отправляйте записи и данные клиентов. Сначала согласуем доступ, способ передачи, обработку, сроки хранения и удаление. Подготовьте обезличенные примеры, которыми вправе делиться.','Алғашқы хабарламаға жазбалар мен клиент деректерін қоспаңыз. Алдымен қолжетімділікті, жіберу жолын, өңдеу, сақтау және жою шарттарын келісеміз. Беруге құқығыңыз бар, жеке деректері жойылған мысалдарды дайындаңыз.')}</p></details>
 <details><summary>{t('Кто ответит в WhatsApp?','WhatsApp-та кім жауап береді?')}</summary><p>Бекарыс Ибрашев · SoyleKit · Астана<br/>+7 706 716 48 49</p></details>
 <aside>{t('При переходе сайт фиксирует нажатие кнопки. Сообщение вы отправляете сами в WhatsApp.','Сайт батырманы басуды тіркейді. Хабарламаны WhatsApp-та өзіңіз жібересіз.')}</aside></div></section></main>
 <footer>SoyleKit · Астана <a href="https://instagram.com/soylekit.kz">@soylekit.kz ↗</a></footer></>
}
