import data from './data/portfolio.json';
import type { Portfolio } from './types/Portfolio';
import { useTheme } from './hooks/useTheme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experiences } from './sections/Experiences';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';
const portfolio:Portfolio=data;
export default function App(){const {theme,toggleTheme}=useTheme();return <><a className="skip-link" href="#main">Ir para o conteúdo</a><Header name={portfolio.profile.name} theme={theme} onToggle={toggleTheme}/><main id="main"><Hero profile={portfolio.profile} resume={portfolio.contact.resume}/><About about={portfolio.about}/><Skills skills={portfolio.skills}/><Experiences experiences={portfolio.experiences}/><Projects projects={portfolio.projects}/><Contact contact={portfolio.contact}/></main><Footer name={portfolio.profile.name}/></>}
