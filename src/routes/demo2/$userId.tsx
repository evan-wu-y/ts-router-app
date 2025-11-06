import { Button } from '@/components/ui/button'
import { userQueryOptions } from '@/data/user-query-options'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/demo2/$userId')({
  loader: ({ context: { queryClient }, params: { userId } }) => {
    return queryClient.ensureQueryData(userQueryOptions(userId))
  },
  component: RouteComponent,
})

function RouteComponent() {
  const userId = Route.useParams().userId
  const { data: user } = useSuspenseQuery(userQueryOptions(userId))
  return (
    <div>
      <div className="flex justify-between">
        <div>
          <p
            className="w-fit text-3xl font-bold"
            style={{ viewTransitionName: `user-${user.id}` }}
          >
            {user.name}
          </p>
        </div>

        <Button asChild className="mt-4 mb-8" variant={'link'}>
          <Link to="/demo2" viewTransition={true}>
            Back to Users
          </Link>
        </Button>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <p className="font-bold">Name: {user.name}</p>
        <p>
          <span className="font-bold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-bold">Phone:</span> {user.phone}
        </p>
        <p>
          <span className="font-bold">Website:</span> {user.website}
        </p>
        <div className="mt-2">
          <span className="font-bold">Address:</span>
          <div className="ml-4">
            <p>
              {user.address.street}, {user.address.suite}
            </p>
            <p>
              {user.address.city}, {user.address.zipcode}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
