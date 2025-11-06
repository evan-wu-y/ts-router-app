import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/a')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello "/_layout/a"!
      <Link to="/b">Go to /_layout/b</Link>
    </div>
  )
}
