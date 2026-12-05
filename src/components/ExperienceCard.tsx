import type { Experience } from '../types/Experience';
export function ExperienceCard({experience:e}:{experience:Experience}){return <article className="panel experience"><div className="eyebrow">{e.role}</div><h3>{e.name}</h3><p>{e.description}</p><div className="tags">{e.technologies.map(t=><span key={t}>{t}</span>)}</div></article>}
