import type { Project } from './Project';
import type { Experience } from './Experience';
export interface Portfolio { profile: {name:string; title:string; description:string; location:string}; about:{description:string; education:string}; skills:{category:string; items:string[]}[]; experiences:Experience[]; projects:Project[]; contact:{email:string; github:string; linkedin:string; resume:string}; }
