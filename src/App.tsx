import { Route, Routes } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import CreateAccount from './pages/CreateAccount'
import AccountSettings from './pages/AccountSettings'
import BottomPager from './components/BottomPager'
import './App.css'

function App() {
  return (
    <>
      <div className="app-shell">
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create" element={<CreateAccount />} />
            <Route path="/settings" element={<AccountSettings />} />
          </Routes>
        </div>
      </div>
      <BottomPager />
    </>
  )
}

// Pages moved to src/pages/*

export default App
