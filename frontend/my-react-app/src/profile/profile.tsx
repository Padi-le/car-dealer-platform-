const requiredDocuments = [
  { name: 'Government ID', detail: 'National ID or passport' },
  { name: "Driver's license", detail: 'A current, valid license' },
  { name: 'Proof of income', detail: 'Recent payslip or income statement' },
]

export default function Profile() {
    const goBack = () => {
        if (window.history.length > 1) {
            window.history.back()
        } else {
            window.location.assign('/')
        }
    }
  return (
    <main className="profile-page">
      <header className="home-header">
        <h1>My profile</h1>
        <button className="back-button" type="button" onClick={goBack}>
            ← Back
        </button>
      </header>

      <div className="profile-layout">
        <section className="documents-section">
          <h2>Required documents</h2>
          <p>Add the documents needed for your dealership profile.</p>

          <div className="document-list">
            {requiredDocuments.map((document) => (
              <article className="document-card" key={document.name}>
                <div>
                  <h3>{document.name}</h3>
                  <p>{document.detail}</p>
                </div>
                <label className="document-upload">
                  Choose file
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    aria-label={`Upload ${document.name}`}
                  />
                </label>
              </article>
            ))}
          </div>
        </section>

        <aside className="profile-summary">
          <div className="profile-avatar" role="img" aria-label="Profile photo placeholder">
            👤
          </div>
          <h2>Your Name</h2>
        </aside>
      </div>
    </main>
  )
}