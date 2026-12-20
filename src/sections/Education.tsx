import SectionTitle from '../components/SectionTitle'
import CourseCard from '../components/CourseCard'
import { courses, education } from '../data/education'

function Education() {
  return (
    <section id="formacao" className="mx-auto max-w-5xl px-6 py-24">
      <SectionTitle
        title="Formação e Cursos"
        subtitle="Onde estudo e o que já aprendi"
      />

      <h3 className="mb-4 text-lg font-semibold text-blue-400">
        Formação acadêmica
      </h3>

      <div className="space-y-6 border-l-2 border-slate-800 pl-6">
        {education.map((item) => (
          <div key={item.course} className="relative">
            <span className="absolute-left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500" />
            <h4 className="font-semibold text-white">{item.course}</h4>
            <p className="text-sm text-slate-400">
              {item.institution} · {item.period}
            </p>
            {item.description && (
              <p className="mt-2 text-slate-400">{item.description}</p>
            )}
          </div>
        ))}
      </div>

      <h3 className="mb-4 mt-12 text-lg font-semibold text-blue-400">Cursos</h3>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.name} course={course} />
        ))}
      </ul>
    </section>
  )
}

export default Education