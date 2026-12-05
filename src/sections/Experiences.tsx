import type { Experience } from '../types/Experience';
import { ExperienceCard } from '../components/ExperienceCard';
export function Experiences({experiences}:{experiences:Experience[]}){return <section id="experiencias" className="shell section"><div className="eyebrow">03 / TRAJETÓRIA</div><h2>Experiências</h2><div className="experience-grid">{experiences.map(e=><ExperienceCard key={e.id} experience={e}/>)}</div></section>}
