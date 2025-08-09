import { useState } from 'react'

export default function Step1({ next, data, update }) {
  const [errors, setErrors] = useState({})

  const handleFile = (e) => {
    update('photo', e.target.files[0])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const eObj = {}

    if (!data.fullName || data.fullName.trim().length < 3) eObj.fullName = 'Please enter at least 3 characters'
    if (!/\S+@\S+\.\S+/.test(data.email)) eObj.email = 'Please enter a valid email'
    if (!/^\d{10}$/.test(data.phone)) eObj.phone = 'Please enter a 10-digit phone number'
    const dobDate = new Date(data.dob)
    const age = new Date().getFullYear() - dobDate.getFullYear()
    if (!data.dob || isNaN(dobDate) || age < 18) eObj.dob = 'You must be at least 18 years old'
    if (!data.photo) eObj.photo = 'Please upload a profile photo'

    setErrors(eObj)
    if (Object.keys(eObj).length === 0) next()
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '8px',
          width: '320px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Personal Details</h2>

        <label>Full name</label>
        <input type="text" value={data.fullName} onChange={e => update('fullName', e.target.value)} />
        {errors.fullName && <span style={{ color: 'red' }}>{errors.fullName}</span>}

        <label style={{ marginTop: '10px' }}>Email</label>
        <input type="email" value={data.email} onChange={e => update('email', e.target.value)} />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}

        <label style={{ marginTop: '10px' }}>Phone Number</label>
        <input type="text" value={data.phone} onChange={e => update('phone', e.target.value)} />
        {errors.phone && <span style={{ color: 'red' }}>{errors.phone}</span>}

        <label style={{ marginTop: '10px' }}>Date of Birth</label>
        <input type="date" value={data.dob} onChange={e => update('dob', e.target.value)} />
        {errors.dob && <span style={{ color: 'red' }}>{errors.dob}</span>}

        <label style={{ marginTop: '10px' }}>Upload Photo</label>
        <input type="file" accept="image/*" onChange={handleFile} />
        {errors.photo && <span style={{ color: 'red' }}>{errors.photo}</span>}

        <button
          type="submit"
          style={{
            marginTop: '20px',
            padding: '10px',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Next
        </button>
      </form>
    </div>
  )
}
