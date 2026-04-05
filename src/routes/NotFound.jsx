import { Link } from "react-router"

function NotFound() {
  return (
    <div className="not-found">
      <h2>404 — Page Not Found</h2>
      <p>There's nothing here!</p>
      <Link to="/">Back to Home</Link>
    </div>
  )
}

export default NotFound
