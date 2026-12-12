import WorkSearch from './work-search';

export default function EditorialNav() {
  return <header className="editorial-nav"><a className="editorial-brand" href="/" aria-label="Eden · Yizhan Zhang">
    EDEN
    <span className="brand-name" aria-hidden="true">{Array.from('YIZHAN ZHANG', (letter, i) => <b key={i}>{letter}</b>)}</span>
  </a>
    <nav aria-label="Portfolio sections"><a href="/work">Selected work</a><a href="/recognition">Recognition</a><a href="/cv">CV</a><WorkSearch/></nav>
  </header>;
}
export function EditorialFooter() {
  return <footer className="editorial-footer"><div><h2>Yizhan Zhang (Eden)</h2><p>Landscape architecture & urban design · London</p></div>
    <div><a href="mailto:edenzhang@gmail.com">Email ↗</a><a href="https://www.linkedin.com/in/edenzhang/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/cv">Curriculum vitae ↗</a></div></footer>;
}
