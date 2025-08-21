import { Link, useLocation, useNavigate } from 'react-router-dom'

const orderedRoutes = ['/', '/login', '/create', '/settings'] as const

export default function BottomPager() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const currentIndex = Math.max(0, orderedRoutes.indexOf((pathname as never) || '/'))
  const total = orderedRoutes.length

  const goPrev = () => {
    if (currentIndex > 0) navigate(orderedRoutes[currentIndex - 1])
  }
  const goNext = () => {
    if (currentIndex < total - 1) navigate(orderedRoutes[currentIndex + 1])
  }

  return (
    <div className="pager">
      <Link to="/" className="pager__btn" aria-label="Home">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 10L12 3L21 10V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 21V12H15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Link>
      <button className="pager__btn" onClick={goPrev} disabled={currentIndex === 0} aria-label="Previous">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <span className="pager__text">{currentIndex + 1} of {total}</span>
      <button className="pager__btn" onClick={goNext} disabled={currentIndex === total - 1} aria-label="Next">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  )
}


