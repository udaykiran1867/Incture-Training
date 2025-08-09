export default function Step5({ next, prev, data, update }) {
  const handleUpload = e => {
    const files = Array.from(e.target.files).slice(0, 5)
    update('documents', files)
  }

  const removeFile = index => {
    const newDocs = [...data.documents]
    newDocs.splice(index, 1)
    update('documents', newDocs)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!data.documents || data.documents.length === 0) {
      alert('Please upload at least one file before proceeding.')
      return
    }
    next()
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
      <form onSubmit={handleSubmit} style={{
        width: '340px',
        padding: '30px',
        background: '#fff',
        borderRadius: '8px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}> Document Upload</h2>

        <label>Upload PDF or Image files (Max 5)</label>
        <input
          type="file"
          accept="application/pdf,image/jpeg,image/png"
          multiple
          onChange={handleUpload}
        />

        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          {data.documents.map((file, i) => (
            <li key={i} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {isImage(file) ? (
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    style={{ width: '40px', height: '40px', objectFit: 'cover', marginRight: '10px', borderRadius: '4px' }}
                  />
                ) : (
                  <span style={{ marginRight: '10px' }}>📄</span>
                )}
                <span>{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  style={{
                    marginLeft: '10px',
                    color: 'red',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={prev}
            style={{
              padding: '10px',
              background: '#6c757d',
              color: '#fff',
              border: 'none',
              borderRadius: '4px'
            }}
          >
            Back
          </button>
          <button
            type="submit"
            style={{
              padding: '10px',
              background: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px'
            }}
          >
            Next
          </button>
        </div>
      </form>
    </div>
  )
}
