import EditorialNav, { EditorialFooter } from '@/components/editorial-nav';
import WorkCollection from '@/components/work-collection';
import { collections } from '@/lib/work-archive';

export const metadata = { title: 'Selected work — Yizhan Zhang (Eden)' };

export default function Work() {
  return <main className="editorial-page"><EditorialNav/>
    <div className="archive-wrap">
      <header className="archive-heading"><h1>Selected work</h1>
        <nav className="collection-nav" aria-label="Work collections">{collections.map(group=>
          <a key={group} href={'#'+group.toLowerCase()}>{group} <span aria-hidden="true">↓</span></a>
        )}</nav>
      </header>
      <WorkCollection/>
    </div><EditorialFooter/></main>;
}
