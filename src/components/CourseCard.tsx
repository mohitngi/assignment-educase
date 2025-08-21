import { Link } from 'react-router-dom'

type Course = {
  id: string
  title: string
  subtitle: string
  image?: string
  progress?: number
}

export default function CourseCard({ course }: { course: Course }) {
  const progress = Math.max(0, Math.min(100, course.progress ?? 0))
  return (
    <Link className="course-card" to={`/courses/${course.id}`}>
      <div className="course-card__media" aria-hidden>
        {course.image ? (
          <img src={course.image} alt="" />
        ) : (
          <div className="course-card__placeholder" />
        )}
      </div>
      <div className="course-card__body">
        <div className="course-card__title">{course.title}</div>
        <div className="course-card__subtitle">{course.subtitle}</div>
        <div className="course-card__progress">
          <div className="course-card__progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </Link>
  )
}


