import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="pf" style={{ background: 'var(--bg)', color: 'var(--ink)', padding: '96px 24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: 40 }}>Page not found</h1>
      <p style={{ marginTop: 16 }}>
        <Link href="/">Back to the home page</Link>
      </p>
    </div>
  )
}

NotFound.standalone = true
