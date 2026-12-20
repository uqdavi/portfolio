import type { Course } from '../types'

type CourseCardProps = {
  course: Course
}

function CourseCard({ course }: CourseCardProps) {
  return (
    <li className="flex flex-col rounded-lg border border-slate-800 bg-slate-900 p-4">
      <h4 className="font-semibold text-white">{course.name}</h4>
      <p className="mt-1 text-sm text-slate-400">
        {course.institution} · {course.year}
        {course.hours && ` · ${course.hours}h`}
      </p>

      {course.certificateUrl && (
        <a
          href={course.certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-sm text-blue-400 transition-colors hover:text-blue-300"
        >
          Ver certificado
        </a>
      )}
    </li>
  )
}

export default CourseCard