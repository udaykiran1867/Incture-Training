import { useState } from 'react'

export default function Step6({ prev, data, goToStep }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!data.fullName || !data.email || !data.phone || !data.documents.length) {
      alert("Please complete all required steps and upload at least one document before submitting.")
      return
    }
    alert("Form submitted successfully!")
    setSubmitted(true)
  }

  const isImage = file => file.type.startsWith('image/')

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: '#f5f5f5'
    }}>
      {!submitted ? (
        <form onSubmit={handleSubmit} style={{
          width: '650px',
          padding: '30px',
          background: '#fff',
          borderRadius: '8px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Review & Submit</h2>

          <ReviewSection title="Personal Details" step={1} data={{
            fullName: data.fullName,
            email: data.email,
            phone: data.phone,
            dob: data.dob
          }} goToStep={goToStep} />

          <ReviewSection title="Job Details" step={2} data={{
            employeeId: data.employeeId,
            department: data.department,
            role: data.role,
            joiningDate: data.joiningDate,
            location: data.location
          }} goToStep={goToStep} />

          <ReviewSection title="Bank Details" step={3} data={{
            accountNumber: data.accountNumber,
            ifsc: data.ifsc,
            pan: data.pan,
            upi: data.upi
          }} goToStep={goToStep} />

          <ReviewSection title="Emergency Contacts" step={4} data={data.contacts} goToStep={goToStep} />

          <div style={{ marginBottom: '15px' }}>
            <strong>Uploaded Documents</strong>
            <button type="button" onClick={() => goToStep(5)} style={editBtnStyle}>Edit</button>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              {data.documents.map((file, i) => (
                <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                  {isImage(file) ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      style={{
                        width: '50px',
                        height: '50px',
                        objectFit: 'cover',
                        marginRight: '10px',
                        borderRadius: '4px'
                      }}
                    />
                  ) : (
                    <span style={{ marginRight: '10px' }}>📄</span>
                  )}
                  <span>{file.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <button type="button" onClick={prev} style={backBtnStyle}>Back</button>
            <button type="submit" style={submitBtnStyle}>Submit</button>
          </div>
        </form>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'green' }}> Form Submitted Successfully!</h2>
          <p>Thank you .</p>
        </div>
      )}
    </div>
  )
}

function ReviewSection({ title, step, data, goToStep }) {
  return (
    <div style={{ marginBottom: '15px' }}>
      <strong>{title}</strong>
      <button type="button" onClick={() => goToStep(step)} style={editBtnStyle}>Edit</button>
      <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
        {Array.isArray(data)
          ? data.map((item, i) => (
              <li key={i}>
                {Object.entries(item).map(([k, v]) => (
                  <div key={k}><strong>{k}:</strong> {v}</div>
                ))}
              </li>
            ))
          : Object.entries(data).map(([key, value]) => (
              <li key={key}>
                {typeof value === 'object' ? (
                  Object.entries(value).map(([k, v]) => (
                    <div key={k}><strong>{k}:</strong> {v}</div>
                  ))
                ) : (
                  <span><strong>{key}:</strong> {value}</span>
                )}
              </li>
            ))
        }
      </ul>
    </div>
  )
}

const editBtnStyle = {
  marginLeft: '10px',
  background: '#ffc107',
  color: '#000',
  border: 'none',
  borderRadius: '4px',
  padding: '4px 8px',
  cursor: 'pointer'
}

const backBtnStyle = {
  padding: '10px',
  background: '#6c757d',
  color: '#fff',
  border: 'none',
  borderRadius: '4px'
}

const submitBtnStyle = {
  padding: '10px',
  background: '#28a745',
  color: '#fff',
  border: 'none',
  borderRadius: '4px'
}
