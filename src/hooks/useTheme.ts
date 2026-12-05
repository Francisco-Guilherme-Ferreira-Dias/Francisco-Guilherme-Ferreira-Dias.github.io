import { useEffect, useState } from 'react';
type Theme = 'light' | 'dark';
export function useTheme() {
 const [theme,setTheme]=useState<Theme>(()=>document.documentElement.dataset.theme==='dark'?'dark':'light');
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme)}catch{/* Storage may be unavailable. */}},[theme]);
 return {theme,toggleTheme:()=>setTheme(t=>t==='dark'?'light':'dark')};
}
