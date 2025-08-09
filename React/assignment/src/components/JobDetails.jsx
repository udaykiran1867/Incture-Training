import { useState } from 'react'

export default function Step2({ next, prev, data, update }) {
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const eObj = {}
    if (!data.employeeId) eObj.employeeId = 'Please enter employee ID'
    if (!data.department) eObj.department = 'Please select department'
    if (!data.role) eObj.role = 'Please enter role'
    if (!data.joiningDate || new Date(data.joiningDate) < new Date()) eObj.joiningDate = 'Joining date must be in the future'
    if (!data.location) eObj.location = 'Please enter location'
    setErrors(eObj)
    if (Object.keys(eObj).length === 0) next()
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f5f5' }}>
      <form onSubmit={handleSubmit} style={{ width: '320px', padding: '30px', background: '#fff', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Step 2: Job Details</h2>

        <label>Employee ID</label>
        <input value={data.employeeId} onChange={e => update('employeeId', e.target.value)} />
        {errors.employeeId && <span style={{ color: 'red' }}>{errors.employeeId}</span>}

        <label style={{ marginTop: '10px' }}>Department</label>
        <select value={data.department} onChange={e => update('department', e.target.value)}>
          <option value="">Select</option>
          <option>Engineering</option>
          <option>HR</option>
          <option>Sales</option>
        </select>
        {errors.department && <span style={{ color: 'red' }}>{errors.department}</span>}

        <label style={{ marginTop: '10px' }}>Role</label>
        <input value={data.role} onChange={e => update('role', e.target.value)} />
        {errors.role && <span style={{ color: 'red' }}>{errors.role}</span>}

        <label style={{ marginTop: '10px' }}>Joining Date</label>
        <input type="date" value={data.joiningDate} onChange={e => update('joiningDate', e.target.value)} />
        {errors.joiningDate && <span style={{ color: 'red' }}>{errors.joiningDate}</span>}

        <label style={{ marginTop: '10px' }}>Work Location</label>
        <select value={data.location} onChange={e => update('location', e.target.value)}>
        <option value="">Select Location</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Delhi">Delhi</option>
        <option value="Chennai">Chennai</option>
        </select>
        {errors.location && <span style={{ color: 'red' }}>{errors.location}</span>}


        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" onClick={prev} style={{ padding: '10px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px' }}>Back</button>
          <button type="submit" style={{ padding: '10px', background: '#28e466ff', color: '#fff', border: 'none', borderRadius: '4px' }}>Next</button>
        </div>
      </form>
    </div>
  )
}
