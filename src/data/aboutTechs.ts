import type { IconType } from 'react-icons'
import { FaJava } from 'react-icons/fa6'
import { SiDiscord, SiNodedotjs, SiReact, SiLua } from 'react-icons/si'

type AboutTech = {
  name: string
  icon: IconType
  color: string
  top: string
  left: string
  size: number
  delay: string
}

export const aboutTechs: AboutTech[] = [
  { name: 'Discord', icon: SiDiscord, color: '#5865F2', top: '8%', left: '33%', size: 48, delay: '0s' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E', top: '26%', left: '78%', size: 72, delay: '-1.5s' },
  { name: 'React', icon: SiReact, color: '#61DAFB', top: '49%', left: '22%', size: 72, delay: '-3s' },
  { name: 'Lua', icon: SiLua, color: '#6C70E0', top: '69%', left: '74%', size: 56, delay: '-4.5s' },
  { name: 'Java', icon: FaJava, color: '#ED8B00', top: '90%', left: '22%', size: 72, delay: '-2s' },
]