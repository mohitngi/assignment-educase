import CategoryChips from '../components/CategoryChips'
import CourseCard from '../components/CourseCard'

export default function Courses() {
  return (
    <div className="page page-courses">
      <h2 className="page-title">Courses</h2>
      <p className="page-subtitle">Browse all</p>

      <CategoryChips
        items={[
          { id: 'all', label: 'All' },
          { id: 'ux', label: 'UX' },
          { id: 'ui', label: 'UI' },
          { id: 'frontend', label: 'Frontend' },
          { id: 'backend', label: 'Backend' },
        ]}
        activeId={'all'}
      />

      <div className="home-grid">
        <CourseCard course={{ id: '10', title: 'Advanced UX', subtitle: '18 lessons', progress: 70 }} />
        <CourseCard course={{ id: '11', title: 'TypeScript Basics', subtitle: '10 lessons', progress: 5 }} />
        <CourseCard course={{ id: '12', title: 'Node.js APIs', subtitle: '14 lessons', progress: 0 }} />
      </div>
    </div>
  )
}


