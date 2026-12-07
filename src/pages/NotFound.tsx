import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-cream px-6 font-sans text-ink">
      <h1 className="font-serif text-5xl font-bold">Page not found</h1>
      <Link to="/" className="text-xl underline">
        Go to the first page
      </Link>
    </main>
  )
}
