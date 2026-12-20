import { useRef } from 'react'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
  const trackRef = useRef<HTMLUListElement>(null)

  function scroll(direction: 'left' | 'right') {
    const track = trackRef.current
    if (!track) return

    const amount = track.clientWidth * 0.8
    track.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 py-24">
      <SectionTitle
        title="Projetos"
        subtitle="Alguns dos projetos que desenvolvi"
      />

      <div className="relative">
        <button
          type="button"
          onClick={() => scroll('left')}
          aria-label="Projetos anteriores"
          className="absolute top-1/2 -left-5 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-blue-500 hover:text-white md:flex"
        >
          ‹
        </button>

        <ul
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <li
              key={project.title}
              className="w-72 shrink-0 snap-start sm:w-80"
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => scroll('right')}
          aria-label="Próximos projetos"
          className="absolute top-1/2 -right-5 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-blue-500 hover:text-white md:flex"
        >
          ›
        </button>
      </div>
    </section>
  )
}

export default Projects