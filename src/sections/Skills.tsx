import SectionTitle from '../components/SectionTitle'
import SkillMarquee from '../components/SkillMarquee'
import { skillCategories } from '../data/skills'

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <SectionTitle
        title="Skills"
        subtitle="Tecnologias que uso e estou estudando (a bolinha amarela marca o que estou aprendendo)"
      />

      <div className="space-y-10">
        {skillCategories.map((category, index) => (
          <div key={category.title}>
            <h3 className="mb-4 text-lg font-semibold text-blue-400">
              {category.title}
            </h3>
            <SkillMarquee
              skills={category.skills}
              reverse={index % 2 === 1}
              duration={25 + index * 5}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills