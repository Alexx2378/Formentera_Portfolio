import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="font-heading text-7xl font-bold">
        404
      </h1>

      <p className="mt-4 text-muted">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-8 inline-block text-primary underline"
      >
        Back to Home
      </Link>
    </section>
  )
}