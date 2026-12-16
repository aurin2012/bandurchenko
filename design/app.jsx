import {useState,useRef,useEffect,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {GlassButton as Button} from './glass/glass-button'
import {COHESION} from './glass/engine'
import {GlassTabs} from './glass/glass-tabs'
const data = {
  base:'./',
  hero:'assets/glass-stone.webp',
  about:document.querySelector('.consultation-description').innerHTML,
  note:document.querySelector('.meta-note').textContent,
  article:document.querySelector('#therapy').content.querySelector('article').innerHTML,
  toc:document.querySelector('#therapy').content.querySelector('.therapy-contents').innerHTML,
  social:[...document.querySelectorAll('.social-card')].map((card,i)=>({
    name:['ВКонтакте','Telegram','Threads'][i],
    desc:card.querySelector('.format-label').textContent,
    icon:card.querySelector('.platform-mark').innerHTML,
    post:card.querySelector('.post-preview').href,
    profile:card.querySelector('.social-link').href,
    excerpt:[...card.querySelectorAll('.post-preview p')].map(p=>p.textContent).join(' ')
  })),
  books:[...document.querySelectorAll('.product-card')].map(card=>{
    const d=document.querySelector('#editions').content.getElementById(card.querySelector('a').getAttribute('aria-controls'))
    const form=d.querySelector('.purchase-form')
    return {
      title:card.querySelector('h3').textContent,
      subtitle:card.querySelector('.card-subtitle')?.textContent,
      type:card.querySelector('.kind').textContent,
      price:card.querySelector('.card-price').textContent,
      image:card.querySelector('img').getAttribute('src'),
      text:d.querySelector('.original').innerHTML,
      review:d.querySelector('.review').getAttribute('href'),
      payment:{action:form.getAttribute('action'),fields:[...form.querySelectorAll('input')].map(({name,value})=>({name,value}))},
      format:[...d.querySelectorAll('.payment-line .kind,.payment-line .chips span')].map(el=>el.textContent).join(' · '),
      delivery:d.querySelector('.delivery-note').textContent
    }
  })
}


const ext={target:'_blank',rel:'noreferrer noopener'}
const tabs=[{value:'home',label:'Главная'},{value:'socials',label:'Соцсети'},{value:'collection',label:'Книги и курс'}]
const paths={out:'M5 19 19 5M5 5h14v14',right:'M3 12h18m-7-7 7 7-7 7',up:'M12 21V3M4 11l8-8 8 8',close:'M5 5l14 14M19 5 5 19',send:'M21 3 3 10.1q-1 .45.1.9l6.5 2.4L19.8 4 10.6 14.3l2.4 6.6q.4 1 1 0L21 3Z',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'}
function Icon({name='out'}){return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65"><path d={paths[name]}/></svg>}
function Raw({html,className}){return <div className={className} dangerouslySetInnerHTML={{__html:html}}/>}
function CardAction({children}){
 return <Button asChild size="md" className="action-pill clear" tint={.22} icon={<Icon name="right"/>}><span>{children}</span></Button>
}
function GlassLink({href,children}){
 return <Button asChild size="md" className="action-pill clear" tint={.22} icon={<Icon/>}><a {...ext} href={href}>{children}</a></Button>
}
function Contacts(){return <div className="contacts">{[['Telegram','https://t.me/Aurin2012'],['ВКонтакте','https://vk.me/bandurchenko17']].map(([n,url])=><GlassLink key={url} href={url}>{n}</GlassLink>)}</div>}
function Purchase({book}){
 return <div className="payment">
   <div className="cost"><strong>{book.price}</strong><span>{book.format}</span></div>
   <form action={book.payment.action} method="post" target="_blank" rel="noopener noreferrer" acceptCharset="UTF-8">
     {book.payment.fields.map(({name,value})=><input key={name} type="hidden" name={name} value={value}/>)}
     <Button asChild size="lg" className="pay primary" material="tinted" icon={<Icon/>}>
       <button type="submit" aria-label={'Оплатить через ЮMoney · '+book.title+' · '+book.price}>Оплатить через ЮMoney</button>
     </Button>
   </form>
 </div>
}
function Panel({id,close,open}){
 const ref=useRef(null)
 useLayoutEffect(()=>{
   // The page behind the dialog occupies a different visual layer.
   const previous = COHESION.on
   COHESION.on = false
   const d = ref.current
   d.showModal()
   d.scrollTop = 0
   return ()=>{ d.close(); COHESION.on = previous }
 },[id])
 let article=id==='article', book=typeof id==='number'?data.books[id]:null,consult=id==='consultation'
 return <dialog data-glass-skip="" ref={ref} className={article?'reader':consult?'consultation':book?.type==='Видеокурс'?'course':book?'edition':''} aria-labelledby="modal-title" onCancel={close} onClick={e=>{if(e.target===ref.current)close()
 const link=e.target.closest('a[href^="#section-"]');if(link){e.preventDefault();document.getElementById(link.hash.slice(1))?.scrollIntoView()}}}>
 <div className="panel" data-glass-backdrop=""><div className="panel-top"><span className="eyebrow">{article?'Статья':book?book.type:'Николай Бандурченко'}</span><Button className="circle clear" tint={.24} aria-label="Закрыть" onClick={close}><Icon name="close"/></Button></div>
 <h2 id="modal-title">{article?'Мой подход к терапии':book?book.title:consult?'Консультация':'Связаться со мной'}</h2>
 {article?<><details><summary>Содержание</summary><Raw className="toc" html={data.toc}/></details><Raw className="prose" html={data.article}/><Button material="tinted" className="plain" size="lg" icon={<Icon/>} onClick={()=>open('consultation')}>Записаться на консультацию</Button></>:book?<>{book.subtitle&&<p>{book.subtitle}</p>}<Raw className="prose" html={book.text}/><div className="links"><GlassLink href={book.review}>Отзывы</GlassLink><GlassLink href={data.base+'offer.html'}>Условия покупки</GlassLink></div><Purchase book={book}/><p className="delivery">{book.delivery}</p></>:<>
 {consult&&<><div className="info"><span>Дистанционно</span><span>1 час</span><strong>5 000 ₽</strong></div><section className="meeting" aria-labelledby="meeting-title"><h3 id="meeting-title">Как проходит консультация</h3><Raw className="prose" html={data.about}/></section><p>Напишите мне, чтобы договориться о встрече</p></>}
 <Contacts/>{!consult&&<a className="mail" href="mailto:hison.com.ua@yandex.ru">hison.com.ua@yandex.ru</a>}
 </>}
 </div></dialog>
}
function App(){
 const [active,setActive]=useState('home'),[panel,updatePanel]=useState(null)
 const previous=useRef('')
 function setPanel(next){
   if(panel===null)previous.current=location.hash
   const hash=next===null?previous.current:typeof next==='number'?'#product-'+(next+1):'#'+next
   history.replaceState(null,'',location.pathname+location.search+hash)
   updatePanel(next)
 }
 useEffect(()=>{
   function route(){
     const id=location.hash.slice(1)
     const product=id.match(/^(?:purchase|product)-([123])$/)
     const modal=['article','consultation','contact'].includes(id)
     previous.current=product?'#collection':''
     updatePanel(product?Number(product[1])-1:modal?id:null)
     const target=product?'collection':id==='top'?'home':id
     if(['home','socials','collection'].includes(target))document.getElementById(target).scrollIntoView()
   }
   route()
   window.addEventListener('hashchange',route)
   return ()=>window.removeEventListener('hashchange',route)
 },[])

 const pending=useRef(null),timer=useRef(null)
 function go(id){
  history.replaceState(null,"",id==="home"?location.pathname+location.search:"#"+id)
  setActive(id);pending.current=id
  clearTimeout(timer.current)
  timer.current=setTimeout(()=>{pending.current=null;readScroll()},1100)
  document.getElementById(id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 function readScroll(){
  if(pending.current)return
  let y=innerHeight*.28
  setActive(window.scrollY<12?'home':document.getElementById('collection').getBoundingClientRect().top<=y||Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-2?'collection':document.getElementById('socials').getBoundingClientRect().top<=y?'socials':'home')
 }
 useEffect(()=>{
  readScroll()
  window.addEventListener('scroll',readScroll,{passive:true})
  const done=()=>{pending.current=null;readScroll()}
  window.addEventListener('scrollend',done)
  return ()=>{window.removeEventListener('scroll',readScroll);window.removeEventListener('scrollend',done)}
 },[])
 return <>
 <a className="skip" href="#socials">К содержимому</a><main>
 <section className="hero" id="home">
 <img className="art" alt="" src={data.hero} fetchPriority="high"/>
 <div className="wrap intro">
 <header>
 <button className="brand" aria-label="В начало" onClick={()=>go('home')}>НБ<span>.</span></button>
 <Button size="lg" aria-label="Написать" className="write clear" tint={.35} icon={<Icon name="send"/>} iconPosition="start" onClick={()=>setPanel('contact')}>Написать</Button>
 </header>
 <div className="copy"><div className="eyebrow">Психолог</div>
 <h1>Николай<br/>Бандурченко</h1>
 <div className="actions">
 <Button size="lg" className="primary" material="tinted" onClick={()=>setPanel('consultation')} icon={<Icon/>}>Записаться на консультацию</Button>
 <Button size="lg" className="read clear" tint={.23} iconPosition="start" icon={<Icon name="book"/>} onClick={()=>setPanel('article')}>Мой подход к терапии</Button>
 </div></div></div>
 </section>
 <div className="wrap">
 <section id="socials" className="block-section">
 <h2>Соцсети</h2>
 <div className="tiles">{data.social.map((s,i)=><article className="social" key={s.name}>
 <div className="social-head">
 {i===1?<svg className="tg-logo" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 0a12 12 0 1 0 0 24 12 12 0 1 0 0-24ZM5 11.6l12.1-4.9c.7-.25 1.15.02 1 .95l-2 9.55c-.1.61-.52.98-1.17.55l-4.34-3.18c-.48-.38-.34-.67 0-1.01l4.17-3.98c.42-.43.13-.55-.3-.26l-5.62 3.63c-.45.29-.78.34-1.35.19L5 12.4c-.5-.14-.48-.57 0-.8Z"/></svg>:<Raw className="mark" html={s.icon}/>}
 <div><h3><a {...ext} href={s.profile}>{s.name}{i===2&&<sup>*</sup>}</a></h3><small>{s.desc}</small></div>
 <Button asChild size="md" className="round clear" tint={.24}><a aria-label={'Открыть '+s.name} {...ext} href={s.profile}><Icon/></a></Button>
 </div>
 <a className="snippet" href={s.post} {...ext}><p>{s.excerpt}</p><CardAction>Читать пост</CardAction></a>
 </article>)}</div>
 </section>
 <section id="collection" className="block-section">
 <h2>Книги и видеокурс</h2>
 <div className="tiles">{data.books.map((b,i)=><button className="product" key={b.title} onClick={()=>setPanel(i)}>
 <span className="cover"><img loading="lazy" alt="" src={b.image}/></span><span className="book-info"><small>{b.type}</small><strong>{b.title}</strong><span className="caption">{b.subtitle||(i===2?'11 уроков и безлимитное сопровождение':'Word · PDF')}</span>
 <span className="bottom"><CardAction>Аннотация</CardAction>{b.price}</span></span></button>)}</div></section>
 <footer><div><div>Бандурченко Николай Владимирович</div><span>Самозанятый · ИНН 910816689499</span></div>
 <div><a href="mailto:hison.com.ua@yandex.ru">hison.com.ua@yandex.ru</a><a href={data.base+'offer.html'} {...ext}>Условия покупки / оферта</a></div>
 <Button className="circle clear" tint={.24} aria-label="Наверх" onClick={()=>go('home')}><Icon name="up"/></Button>
 <p>{data.note}</p></footer>
 </div></main>
 <nav><GlassTabs className="menu" size="lg" highlightClassName="lens" aria-label="Разделы сайта" options={tabs} value={active} onValueChange={go}/></nav>
 {panel!==null&&<Panel key={panel} id={panel} close={()=>setPanel(null)} open={setPanel}/>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
