import type { IconType } from 'react-icons'

export type Skill = {
  name: string
  icon: IconType
  color: string
  studying?: boolean
}

export type SkillCategory = {
  title: string
  skills: Skill[]
}

export type Project = {
  title: string
  description: string
  image?: string
  technologies: string[]
  repoUrl: string
  liveUrl?: string
  vibecoded?: boolean
}

export type Education = {
  course: string
  institution: string
  period: string
  description?: string
}

export type Course = {
  name: string
  institution: string
  year: number
  hours?: number
  certificateUrl?: string
}