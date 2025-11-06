import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/b')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello "/_layout/b"!
      <Link to="/a">Go to /_layout/a</Link>
    </div>
  )
}
