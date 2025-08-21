import SearchBar from '../components/SearchBar'
import CategoryChips from '../components/CategoryChips'
import CourseCard from '../components/CourseCard'
export default function Home() {
  return (
    <div className="page page-home">
      <h2 className="page-title">Discover</h2>
      <p className="page-subtitle">Find your next course</p>
      <SearchBar />

      <CategoryChips
        items={[
          { id: 'all', label: 'All' },
          { id: 'design', label: 'Design' },
          { id: 'dev', label: 'Development' },
          { id: 'marketing', label: 'Marketing' },
          { id: 'business', label: 'Business' },
        ]}
        activeId={'all'}
      />

      <div className="home-grid">
        <CourseCard course={{ id: '1', title: 'UI Design Basics', subtitle: '12 lessons', progress: 45 }} />
        <CourseCard course={{ id: '2', title: 'React for Beginners', subtitle: '24 lessons', progress: 20 }} />
      </div>
    </div>
  )
}


