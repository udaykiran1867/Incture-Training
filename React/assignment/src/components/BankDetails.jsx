import { useState } from 'react'

export default function Step3({ next, prev, data, update }) {
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const eObj = {}
    if (!/^\d{9,18}$/.test(data.accountNumber)) eObj.accountNumber = 'Enter valid account number'
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(data.ifsc)) eObj.ifsc = 'Invalid IFSC'
    if (!/[A-Z]{5}[0-9]{4}[A-Z]{1}/.test(data.pan)) eObj.pan = 'Invalid PAN'
    if (data.upi && !data.upi.includes('@')) eObj.upi = 'Invalid UPI ID'
    setErrors(eObj)
    if (Object.keys(eObj).length === 0) next()
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f5f5' }}>
      <form onSubmit={handleSubmit} style={{ width: '320px', padding: '30px', background: '#fff', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}> Bank Details</h2>

        <label>Account Number</label>
        <input value={data.accountNumber} onChange={e => update('accountNumber', e.target.value)} />
        {errors.accountNumber && <span style={{ color: 'red' }}>{errors.accountNumber}</span>}

        <label style={{ marginTop: '10px' }}>IFSC Code</label>
        <input value={data.ifsc} onChange={e => update('ifsc', e.target.value)} />
        {errors.ifsc && <span style={{ color: 'red' }}>{errors.ifsc}</span>}

        <label style={{ marginTop: '10px' }}>PAN Number</label>
        <input value={data.pan} onChange={e => update('pan', e.target.value)} />
        {errors.pan && <span style={{ color: 'red' }}>{errors.pan}</span>}

        <label style={{ marginTop: '10px' }}>UPI ID (optional)</label>
        <input value={data.upi} onChange={e => update('upi', e.target.value)} />
        {errors.upi && <span style={{ color: 'red' }}>{errors.upi}</span>}

        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" onClick={prev} style={{ padding: '10px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px' }}>Back</button>
          <button type="submit" style={{ padding: '10px', background: '#0ceb69ff', color: '#fff', border: 'none', borderRadius: '4px',borderRadius:'3px' }}>Next</button>
        </div>
      </form>
    </div>
  )
}
//BARB0ACHALP
//AAAPA1234A