import SectionTitle from '../components/SectionTitle'
import { aboutTechs } from '../data/aboutTechs'

function About() {
  return (
    <section id="sobre" className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid items-start gap-12 md:grid-cols-2">
        <div>
          <SectionTitle
            title="Sobre mim"
            subtitle="Um pouco da minha trajetória"
          />

          <div className="space-y-4 text-slate-300">
            <p>
              Comecei a programar em 2020, criando bots de Discord com Node.js.
              Em 2022 passei a desenvolver sites por hobby e aprendizado, e em
              2024 criei jogos online em Lua para me divertir com meus amigos.
              No último ano da escola (2025), pausei a programação para focar
              nos estudos.
            </p>
            <p>
              Na hora de escolher a faculdade, percebi que a programação era o
              que eu queria seguir profissionalmente. Em 2026 entrei em Análise
              e Desenvolvimento de Sistemas na UFRN e voltei a estudar com mais
              foco.
            </p>
            <p>
              Hoje meu objetivo é me tornar desenvolvedor back-end, trabalhando
              com Java e Spring. Gosto de entender como as coisas funcionam por
              trás da interface.
            </p>
          </div>
        </div>

        <div className="relative mx-auto h-[24rem] w-full max-w-xs">
          {aboutTechs.map((tech) => (
            <div
              key={tech.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ top: tech.top, left: tech.left }}
            >
              <tech.icon
                title={tech.name}
                className="animate-float"
                style={{
                  fontSize: tech.size,
                  color: tech.color,
                  animationDelay: tech.delay,
                  filter: `drop-shadow(0 0 16px ${tech.color}66)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About