import type { Project } from '../types/Project';
import { ProjectCard } from '../components/ProjectCard';
export function Projects({projects}:{projects:Project[]}){return <section id="projetos" className="shell section"><div className="eyebrow">04 / CRIAÇÕES</div><h2>Projetos pessoais</h2>{projects.length?<div className="experience-grid">{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</div>:<p>Novos projetos pessoais serão publicados aqui após sua conclusão.</p>}</section>}
