'use client';

import {useEffect, useRef, type ReactNode} from 'react';

// A native disclosure still works when the enhancement or the entire JS bundle is unavailable.
export default function NavigationMenu({children}:{children:ReactNode}) {
  const menu=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    const el=menu.current;
    if(!el)return;
    const close=()=>{el.open=false;};
    const outside=(event:Event)=>{
      if(el.open && event.target instanceof Node && !el.contains(event.target))close();
    };
    const escape=(event:KeyboardEvent)=>{
      if(el.open && event.key==='Escape'){
        event.preventDefault();
        close();
        el.querySelector('summary')?.focus({preventScroll:true});
      }
    };
    const desktop=window.matchMedia('(min-width: 1240px)');
    desktop.addEventListener('change',close);
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    document.addEventListener('keydown',escape);
    window.addEventListener('pageshow',close);
    return ()=>{
      desktop.removeEventListener('change',close);
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
      document.removeEventListener('keydown',escape);
      window.removeEventListener('pageshow',close);
    };
  },[]);
  return <details className="ed-mobile-menu" ref={menu}>{children}</details>;
}
