'use client';

import { useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { catalogue } from '@/lib/work-archive';

const keywords = ['Planting', 'Masterplanning', 'Exhibition', 'Competition', 'Hospitality'];
const normalise = (s:string) => s.normalize('NFKD').replace(/[\u0300-\u036f’'‘]/g, '').toLowerCase();
const entries = catalogue.map(project => ({
  project,
  text: normalise([project.title, project.subtitle ?? "", project.place, project.period, project.practice, project.role,
    project.collection, project.overview, project.contribution, ...project.tags,
    ...(project.records ?? []).map(r => [r.title, ...r.types, r.detail].join(' '))
  ].join(' '))
}));

export default function WorkSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const terms = normalise(query).trim().split(/\s+/).filter(Boolean);
  const results = entries.filter(entry => terms.every(term => entry.text.includes(term)));
  function openSearch() {
    setQuery('');
    dialog.current?.showModal();
    field.current?.focus();
  }
  return <>
    <button className="search-launch" type="button" onClick={openSearch} aria-haspopup="dialog" aria-label="Search portfolio"><Search size={17}/><span>Search</span></button>
    <dialog ref={dialog} className="archive-search" aria-labelledby="work-search-title"
      onClick={e => {if(e.target===e.currentTarget) dialog.current?.close();}}>
      <div className="search-sheet">
        <header><h2 id="work-search-title">Search the portfolio</h2><button type="button" aria-label="Close search" onClick={()=>dialog.current?.close()}><X size={20}/></button></header>
        <label className="search-field"><Search size={20}/><input ref={field} type="search" aria-label="Project, place or keyword" placeholder="Project, place or keyword" value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <div className="search-keywords">{keywords.map(word=><button key={word} type="button" aria-pressed={query===word} onClick={()=>setQuery(query===word?'':word)}>{word}</button>)}</div>
        <p className="result-count" aria-live="polite">{results.length} {results.length===1?'project':'projects'}</p>
        <div className="search-scroll">{results.map(({project:p})=><a className="search-result" key={p.slug} href={p.href} onClick={()=>dialog.current?.close()}><img src={p.image} alt="" width={68} height={50}/><span><strong>{p.title}</strong><small>{p.collection} · {p.place}</small></span><span aria-hidden="true">↗</span></a>)}
          {!results.length&&<div className="empty-result"><p>No projects match “{query}”.</p><button onClick={()=>{setQuery('');field.current?.focus();}}>Clear search</button></div>}
        </div>
      </div>
    </dialog>
  </>;
}
