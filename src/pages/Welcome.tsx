import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()
  return (
    <div className="page welcome">
      <div className="welcome-spacer" />
      <div className="welcome-content">
        <h1 className="display">Welcome to PopX</h1>
        <p className="lead">Lorem ipsum dolor sit amet, <br></br>consectetur adipiscing elit,</p>
        <div className="vgap-12" />
        <Button variant="primary" full onClick={() => navigate('/create')}>Create Account</Button>
        <div className="vgap-8" />
        <Button variant="secondary" full onClick={() => navigate('/login')}>Already Registered? Login</Button>
      </div>
    </div>
  )
}


