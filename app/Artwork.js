'use client'
import {SiApachekafka} from 'react-icons/si'
import {useEffect,useRef,useState} from 'react'

const greetings = [
  ['en','Hey, I’m'],
  ['hi','नमस्ते, मैं',' हूँ'],
  ['as','নমস্কাৰ, মই'],
]

export default function Artwork({name,email,resume,role}){
  const [index,setIndex]=useState(0)
  const canvas=useRef(null)
  const button=useRef(null)
  const download=useRef(null)
  const mail=useRef(null)
  const [lang,hello,ending='']=greetings[index]
  useEffect(()=>{
    let cancelled=false,dispose
    import('./scene').then(({mount})=>{
      if(!cancelled)dispose=mount(canvas.current)
    })
    function keystroke(event){
      if(event.repeat||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target!==document.body)return
      if(event.key==='Enter'&&window.scrollY<innerHeight*.4)button.current.click()
      if(event.key==='r')download.current.click()
      if(event.key==='e')mail.current.click()
    }
    window.addEventListener('keydown',keystroke)
    return ()=>{
      cancelled=true
      dispose?.()
      window.removeEventListener('keydown',keystroke)
    }
  },[])
  function change(){
    canvas.current.dispatchEvent(new Event('press'))
    setIndex(i=>(i+1)%greetings.length)
  }
  return <>
    <div className="greeting">
      <h1 aria-live="polite" lang={lang}>{hello} <a href="#about">{name}</a>{ending}!</h1>
    </div>
    <div className="intro">
      <p>I’m a data engineer and M.Tech student at NIT Delhi, India 🇮🇳</p>
      <p>I build streaming pipelines with <span className="inline"><SiApachekafka aria-hidden/>Kafka</span> and Databricks.</p>
      <p>My side projects range from research paper search to HTTP proxies.</p>
    </div>
    <div className="actions">
      <a ref={download} href={resume} download aria-keyshortcuts="R"><kbd>R</kbd> Download résumé</a>
      <a ref={mail} href={'mailto:'+email} aria-keyshortcuts="E"><kbd>E</kbd> Send an email</a>
    </div>
    <a className="status" href="#about">{role}</a>
    <button ref={button} className="art" onClick={change} aria-label="Change greeting">
      <canvas ref={canvas}/>
    </button>
  </>
}
