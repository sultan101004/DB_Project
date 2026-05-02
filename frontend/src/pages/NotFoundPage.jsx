import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="center-message">
      <h1>Page not found</h1>
      <p>
        <Link to="/">Back to dashboard</Link>
      </p>
    </div>
  )
}
