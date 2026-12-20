import type { Skill } from '../types'

type SkillMarqueeProps = {
  skills: Skill[]
  reverse?: boolean
  duration?: number
}

function SkillMarquee({ skills, reverse = false, duration = 30 }: SkillMarqueeProps) {
  // Repete a lista até ter itens suficientes para cobrir a largura da tela
  const repeat = Math.ceil(8 / skills.length)
  const half = Array.from({ length: repeat }, () => skills).flat()
  const items = [...half, ...half]

  return (
    <div className="group overflow-hidden pt-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {items.map((skill, index) => (
          <li
            key={`${skill.name}-${index}`}
            aria-hidden={index >= half.length}
            className="mr-4 shrink-0"
          >
            <div className="group/item relative flex h-20 w-20 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 transition-colors hover:border-blue-500">
              <skill.icon className="text-4xl" style={{ color: skill.color }} />

              {skill.studying && (
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-amber-400" />
              )}

              <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover/item:opacity-100">
                {skill.name}
                {skill.studying && (
                  <span className="text-amber-400"> · estudando</span>
                )}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SkillMarquee