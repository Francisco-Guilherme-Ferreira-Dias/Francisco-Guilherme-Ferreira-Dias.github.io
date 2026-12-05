import type { Portfolio } from '../types/Portfolio';
import { GraduationCap } from 'lucide-react';
export function About({about}:{about:Portfolio['about']}){return <section id="sobre" className="shell section"><div className="eyebrow">01 / PERFIL</div><h2>Sobre mim</h2><div className="about-grid"><p>{about.description}</p><div className="panel education"><GraduationCap size={26}/><div><strong>Formação acadêmica</strong><p>{about.education}</p></div></div></div></section>}
