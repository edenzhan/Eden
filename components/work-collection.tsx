'use client';

import { useEffect, useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { catalogue, collections } from '@/lib/work-archive';
import ArchiveProject from './archive-project';

type Project = (typeof catalogue)[number];
const projectHash = (slug:string) => '#project-'+slug;

export default function WorkCollection() {
  const [selected, setSelected] = useState<Project|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement|null>(null);
  const previousHash = useRef('');
  const openedHere = useRef(false);

  useEffect(()=>{
    function matchLocation() {
      const match = catalogue.find(p=>projectHash(p.slug)===window.location.hash);
      setSelected(match ?? null);
      if (!match) openedHere.current=false;
    }
    matchLocation();
    window.addEventListener('hashchange', matchLocation);
    window.addEventListener('popstate', matchLocation);
    return ()=>{
      window.removeEventListener('hashchange',matchLocation);
      window.removeEventListener('popstate',matchLocation);
    };
  },[]);

  useEffect(()=>{
    const el=dialog.current;
    if (!el) return;
    if (selected && !el.open) {
      el.showModal();
      el.scrollTop=0;
    } else if (!selected && el.open) {
      el.close();
      trigger.current?.focus({preventScroll:true});
    }
  },[selected]);

  function open(p:Project, button:HTMLButtonElement) {
    trigger.current=button;
    previousHash.current=window.location.hash;
    openedHere.current=true;
    window.history.pushState(null,'',projectHash(p.slug));
    setSelected(p);
  }
  function close() {
    if (openedHere.current) {
      window.history.back();
    } else {
      window.history.replaceState(null,'',window.location.pathname+window.location.search+previousHash.current);
      setSelected(null);
      if (selected) document.getElementById('card-'+selected.slug)?.focus({preventScroll:true});
    }
  }

  return <>
    {collections.map(group=><section key={group} id={group.toLowerCase()} className="archive-section">
      <h2>{group} work</h2>
      <div className="archive-grid">{catalogue.filter(p=>p.collection===group).map(p=>
        <button key={p.slug} type="button" className="archive-card" id={'card-'+p.slug} aria-label={'View '+p.title} aria-haspopup="dialog" onClick={e=>open(p,e.currentTarget)}>
          <span className="card-image">
            <img src={p.image} alt="" loading={p.slug==='sanya-dadonghai'?'eager':'lazy'}/>
            <span className="card-overlay"><span>{p.practice}</span><strong>{p.role}</strong><span className="card-open">View project <Expand size={16}/></span></span>
          </span>
          <small>{p.place} · {p.period}</small><span className="card-title">{p.title}<Expand size={17} aria-hidden="true"/></span>{p.subtitle && <span className="archive-subtitle">{p.subtitle}</span>}
        </button>
      )}</div>
    </section>)}
    <dialog ref={dialog} className="project-reader" aria-labelledby="archive-project-title"
      onCancel={e=>{if(e.target===e.currentTarget){e.preventDefault();close();}}} onClick={e=>{if(e.target===e.currentTarget) close();}}>
      {selected && <div className="reader-paper"><div className="reader-tools"><button type="button" onClick={close} aria-label="Close project"><X size={18}/> Close</button></div>
        <ArchiveProject project={selected}/>
      </div>}
    </dialog>
  </>;
}
