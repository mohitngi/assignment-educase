import TextField from '../components/TextField'
import RadioGroup from '../components/RadioGroup'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

export default function CreateAccount() {
  const navigate = useNavigate()
  
  return (
    <div className="page form-page">
      <div className="form-header">
        <h1 className="display">Create your <br /> PopX account</h1>
      </div>
      <div className="form-stack">
        <TextField label="Full Name" required placeholder="Marry Doe" />
        <TextField label="Phone number" required placeholder="Marry Doe" />
        <TextField label="Email address" required placeholder="Marry Doe" />
        <TextField label="Password" required placeholder="Marry Doe" type="password" />
        <TextField label="Company name" placeholder="Marry Doe" />
        <RadioGroup label="Are you an Agency?" required options={[{ id: 'yes', label: 'Yes' }, { id: 'no', label: 'No' }]} />
      </div>
      <div className="form-footer">
        <Button variant="primary" full onClick={() => navigate('/settings')}>Create Account</Button>
      </div>
    </div>
  )
}


