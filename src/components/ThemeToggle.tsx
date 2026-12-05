import { Moon, Sun } from 'lucide-react';
export function ThemeToggle({theme,onToggle}:{theme:'light'|'dark';onToggle:()=>void}){return <button className="icon-button" onClick={onToggle} aria-label={theme==='dark'?'Ativar tema claro':'Ativar tema escuro'}>{theme==='dark'?<Sun size={20}/>:<Moon size={20}/>}</button>}
