'use client';
import {useEffect} from 'react';

export function showLinkedQuestion(hash:string,doc:Document){
  if(!/^#ask-[a-z-]+$/.test(hash)) return;
  const section=doc.getElementById(hash.slice(1)) as HTMLDetailsElement|null;
  if(section?.tagName!=='DETAILS'||section.open)return;
  section.open=true;
  section.scrollIntoView({block:'start'});
}

export default function FaqPermalinks(){
  useEffect(()=>{
    const open=()=>showLinkedQuestion(window.location.hash,document);
    open();
    window.addEventListener('hashchange',open);
    return ()=>window.removeEventListener('hashchange',open);
  },[]);
  return null;
}
