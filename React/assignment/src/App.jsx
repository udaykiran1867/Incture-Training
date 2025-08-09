import { useState } from 'react'
import Step1 from './components/PersonalDetails.jsx'
import Step2 from './components/JobDetails.jsx'
import Step3 from './components/BankDetails.jsx'
import Step4 from './components/EmergencyContacts'
import Step5 from './components/DocumentUpload'
import Step6 from './components/ReviewSubmit'

export default function App() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', dob: '', photo: null,
    employeeId: '', department: '', role: '', joiningDate: '', location: '',
    accountNumber: '', ifsc: '', pan: '', upi: '',
    contacts: [{ name: '', relation: '', phone: '' }],
    documents: []
  })

  const next = () => setStep(step + 1)
  const prev = () => setStep(step - 1)
  const goToStep = (stepNumber) => setStep(stepNumber)

  const updateForm = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const updateNestedForm = (field, value) => {
    setFormData({ ...formData, ...value })
  }

  const steps = {
    1: <Step1 next={next} data={formData} update={updateForm} />,
    2: <Step2 next={next} prev={prev} data={formData} update={updateForm} />,
    3: <Step3 next={next} prev={prev} data={formData} update={updateForm} />,
    4: <Step4 next={next} prev={prev} data={formData} update={updateNestedForm} />,
    5: <Step5 next={next} prev={prev} data={formData} update={updateForm} />,
    6: <Step6 prev={prev} data={formData} goToStep={goToStep} />
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <header style={{ padding: '20px', background: '#007bff', color: '#fff', textAlign: 'center' }}>
        <h1>Employee Registration</h1>
        <p>Step {step} of 6</p>
      </header>

      <main style={{ padding: '20px' }}>
        {steps[step]}
      </main>
    </div>
  )
}
