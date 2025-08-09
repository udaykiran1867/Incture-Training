import { useState } from 'react'

export default function Step4({ next, prev, data, update }) {
  const [errors, setErrors] = useState([])

  const validate = () => {
    const eList = data.contacts.map(c => {
      const e = {}
      if (!c.name || c.name.length < 3) e.name = 'Name too short'
      if (!c.relation) e.relation = 'Select relation'
      if (!/^\d{10}$/.test(c.phone)) e.phone = 'Invalid phone'
      return e
    })
    setErrors(eList)
    return eList.every(e => Object.keys(e).length === 0)
  }

  const handleChange = (index, field, value) => {
    const updated = [...data.contacts]
    updated[index][field] = value
    update('contacts', { contacts: updated })
  }

  const addContact = () => {
    update('contacts', { contacts: [...data.contacts, { name: '', relation: '', phone: '' }] })
  }

  const removeContact = (i) => {
    const updated = [...data.contacts]
    updated.splice(i, 1)
    update('contacts', { contacts: updated })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) next()
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f5f5' }}>
      <form onSubmit={handleSubmit} style={{ width: '340px', padding: '30px', background: '#fff', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}> Emergency Contacts</h2>

        {data.contacts.map((c, i) => (
          <div key={i} style={{ marginBottom: '20px', borderBottom: '1px solid #ddd', paddingBottom: '15px' }}>
            <label>Name</label>
            <input value={c.name} onChange={e => handleChange(i, 'name', e.target.value)} />
            {errors[i]?.name && <span style={{ color: 'red' }}>{errors[i].name}</span>}

            <label style={{ marginTop: '10px' }}>Relation</label>
            <select value={c.relation} onChange={e => handleChange(i, 'relation', e.target.value)}>
              <option value="">Select</option>
              <option>Parent</option>
              <option>Sibling</option>
              <option>Spouse</option>
              <option>Friend</option>
            </select>
            {errors[i]?.relation && <span style={{ color: 'red' }}>{errors[i].relation}</span>}

            <label style={{ marginTop: '10px' }}>Phone</label>
            <input value={c.phone} onChange={e => handleChange(i, 'phone', e.target.value)} />
            {errors[i]?.phone && <span style={{ color: 'red' }}>{errors[i].phone}</span>}

            <button type="button" onClick={() => removeContact(i)} style={{ marginTop: '10px', background: '#dc3545', color: 'white', padding: '5px', border: 'none', borderRadius: '4px' }}>
              Remove
            </button>
          </div>
        ))}

        <button type="button" onClick={addContact} style={{ background: '#28a745', color: '#fff', border: 'none', padding: '8px', borderRadius: '4px', marginBottom: '20px' }}>
          Add Contact
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" onClick={prev} style={{ padding: '10px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px' }}>Back</button>
          <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}>Next</button>
        </div>
      </form>
    </div>
  )
}
