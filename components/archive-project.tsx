import { catalogue } from '@/lib/work-archive';
import DrawingView from './drawing-view';
import ViewportVideo from './viewport-video';

type Project = (typeof catalogue)[number];

function Drawings({project}: {project: Project}) {
  return <>
    {project.gallery && <section className="archive-gallery" data-layout={project.galleryLayout} aria-label="Project views">
      {project.gallery.map(view => <figure key={view.image}>
        <DrawingView src={view.image} caption={view.caption || view.title || project.title} label={view.title ? 'Open '+view.title : undefined}><img src={view.image} width={view.width} height={view.height} alt={view.title ?? view.caption} loading="lazy"/></DrawingView>
        {!view.hideCaption && <figcaption>{view.title && <h3>{view.title}</h3>}{view.caption}</figcaption>}
      </figure>)}
    </section>}
    {project.gallerySource && <p><a className="full-drawing" href={project.gallerySource.url} target="_blank" rel="noreferrer">{project.gallerySource.label} ↗</a></p>}
    {project.boards && <section className="archive-boards"><h3>Competition boards</h3><div>
      {project.boards.map((board,i) => <figure key={board.image}>
        <DrawingView src={board.image} caption={board.caption} label={'Open full-size board '+(i+1)}><img src={board.image} width={2261} height={3200} loading="lazy" alt={board.caption}/></DrawingView>
        <figcaption><strong>Board {i+1}</strong> · {board.caption}</figcaption>
      </figure>)}
    </div></section>}
  </>;
}

export default function ArchiveProject({project:p}: {project:Project}) {
  const cover = p.openingView ?? p;
  const image = p.fullImage?.src ?? cover.image;
  return <article className="archive-story">
    <header><p>{p.place} · {p.period}</p><h2 id="archive-project-title">{p.title}</h2><p className="archive-subtitle">{p.subtitle}</p><p className="project-role">{p.role}</p></header>
    <figure className="story-cover">
      {p.video
        ? <ViewportVideo src={p.video} poster={p.image} label={p.caption}/>
        : <DrawingView src={image} caption={cover.caption} label={'Open full image of '+p.title}><img src={cover.image} alt={cover.caption}/></DrawingView>}
      <figcaption>{cover.caption}{p.fullImage && <DrawingView className="full-drawing" src={image} caption={p.caption} label="Open full-size drawing">Open full-size drawing</DrawingView>}</figcaption>
    </figure>
    <div className="story-copy"><section><h3>{p.boards?'Design statement':'The project'}</h3><p>{p.overview}</p></section>{p.contribution && <section><h3>My contribution</h3><p>{p.contribution}</p></section>}</div>
    <Drawings project={p}/>
    {p.animationId && <section className="exhibition-film">
      <h3>Project animation</h3>
      <div className="film-player"><iframe src={'https://player.vimeo.com/video/'+p.animationId+'?dnt=1'} title={p.title+' — project animation by Yizhan Zhang'} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen/></div>
      <a className="full-drawing" href={'https://vimeo.com/'+p.animationId} target="_blank" rel="noreferrer">Watch on Vimeo ↗</a>
    </section>}
    {p.closingView && <figure className="closing-view">
      <DrawingView src={p.closingView.image} caption={p.closingView.caption}><img src={p.closingView.image} alt={p.closingView.caption} loading="lazy"/></DrawingView>
      <figcaption>{p.closingView.caption}</figcaption>
    </figure>}
    {p.records && p.records.length > 0 && <section className="study-records"><h3>Public record</h3>{p.records.map(r=><article key={r.id}><small>{r.date}</small><h4>{r.title}</h4><p>{r.detail}</p><nav aria-label={r.title+' sources'}>{[r,...(r.additionalSources ?? [])].map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</nav></article>)}</section>}
  </article>;
}
