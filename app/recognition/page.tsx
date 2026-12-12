import EditorialNav, { EditorialFooter } from '@/components/editorial-nav';
import { studies, studyHref } from '@/lib/work-archive';

export const metadata = { title: 'Recognition — Yizhan Zhang (Eden)' };
const records = studies.flatMap(study => study.records.map(record => ({study, record})))
  .sort((a, b) => b.record.sortDate.localeCompare(a.record.sortDate));

export default function Recognition() {
  return <main className="editorial-page"><EditorialNav/><div className="archive-wrap">
    <header className="archive-heading"><h1>Recognition</h1></header>
    <div className="archive-records">{records.map(({study,record:r})=>
      <article id={r.id} key={r.id}>
        <a id={r.id==='venice' ? 'oxagon-press' : undefined} href={studyHref(study.slug)} className="record-image" aria-label={'View '+study.title}><img src={study.image} alt="" loading="lazy"/></a>
        <div><small>{r.date} · {r.types.join(' · ')}</small><h2>{r.title}</h2><h3>{study.title}</h3>
          <p>{r.detail}</p><p className="record-role">{study.role}</p>
          <nav aria-label={study.title+' links'}><a href={studyHref(study.slug)}>View project →</a>{[r,...(r.additionalSources ?? [])].map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</nav>
        </div>
      </article>)}</div>
  </div><EditorialFooter/></main>;
}
