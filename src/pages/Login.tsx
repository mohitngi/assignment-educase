import TextField from '../components/TextField'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  
  return (
    <div className="page form-page">
      <div className="form-header">
        <h1 className="display">Signin to your<br />PopX account</h1>
        <p className="lead">Lorem ipsum dolor sit amet, <br />consectetur adipiscing elit,</p>
      </div>
      <div className="form-stack">
        <TextField label="Email Address" placeholder="Enter email address" />
        <TextField label="Password" placeholder="Enter password" type="password" />
      </div>
      <div className="form-footer">
        <Button variant="secondary" full onClick={() => navigate('/settings')}>Login</Button>
      </div>
    </div>
  )
}


