import type { SkillCategory } from '../types'
import { FaCss3Alt, FaHtml5, FaJava } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiIntellijidea,
  SiJavascript,
  SiLua,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiInsomnia,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiCplusplus,
  SiDocker
} from 'react-icons/si'

export const skillCategories: SkillCategory[] = [
  {
    title: 'Back-end',
    skills: [
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', studying: true },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Lua', icon: SiLua, color: '#6C70E0' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    ],
  },
  {
    title: 'Front-end',
    skills: [
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Vite', icon: SiVite, color: '#A78BFA' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
    ],
  },
  {
    title: 'Ferramentas',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
      { name: 'VSCode', icon: VscVscode, color: '#2F9AE0' },
      { name: 'IntelliJ', icon: SiIntellijidea, color: '#FE315D' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'Insomnia', icon: SiInsomnia, color: '#4000BF' },
      { name: 'Docker', icon: SiDocker, color: '#6172FF', studying: true },
    ],
  },
]