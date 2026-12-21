import type { Project } from '../types'

type ProjectCardProps = {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition-colors hover:border-blue-500">
      <div className="relative">
        {project.image ? (
          <img
            src={project.image}
            alt={`Captura de tela do projeto ${project.title}`}
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center bg-linear-to-br from-slate-800 to-blue-950 font-code text-sm text-slate-500">
            sem imagem
          </div>
        )}

        {project.vibecoded && (
          <span
            title="Projeto desenvolvido com auxílio de IA (vibe coding)"
            className="absolute top-3 right-3 rounded-md border border-blue-400/40 bg-slate-950/80 px-2 py-1 font-code text-xs font-bold tracking-wider text-blue-300 shadow-lg backdrop-blur"
          >
            &lt;VIBECODE/&gt;
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>

        <p className="mt-3 flex-1 text-slate-400">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs text-blue-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4 text-sm font-medium">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 transition-colors hover:text-white"
          >
            Código
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 transition-colors hover:text-blue-300"
            >
              Ver online
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard