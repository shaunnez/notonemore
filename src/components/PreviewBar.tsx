import { Link } from 'react-router-dom'

/** The thin bar at the top of each design preview. Remove it when the client has chosen a design. */
export function PreviewBar({ design }: { design: 1 | 2 | 3 }) {
  return (
    <div className="bg-black px-4 py-1.5 text-center font-sans text-sm text-white">
      Design preview {design} of 3. Draft copy and stock photos.{' '}
      <Link to="/" className="underline">
        See all designs
      </Link>
    </div>
  )
}
