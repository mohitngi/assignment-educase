import { useParams, NavLink } from 'react-router-dom'

export default function CourseDetail() {
  const { id } = useParams()

  return (
    <div className="page page-course-detail">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <NavLink to="/courses" className="chip">Back</NavLink>
        <h2 className="page-title" style={{ margin: 0 }}>Course #{id}</h2>
      </div>
      <p className="page-subtitle">Detail screen per design specs.</p>
      <div className="course-card">
        <div className="course-card__media" />
        <div className="course-card__body">
          <div className="course-card__title">Sample section</div>
          <div className="course-card__subtitle">3 lessons</div>
        </div>
      </div>
    </div>
  )
}


