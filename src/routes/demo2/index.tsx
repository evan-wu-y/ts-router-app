import { Suspense, use, useEffect, useEffectEvent, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/loading-spinner'
import { delay, type User } from '@/data/user-query-options'

const fetchPost = async () => {
  // return delay(4000).then(() => ({
  //   title: "Post Dedicated",
  //   body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae sed amet magnam nihil fugit modi sequi atque error ipsam minima quod debitis at cupiditate ducimus impedit saepe animi eos, id temporibus voluptatum quam tempora? Maxime necessitatibus perspiciatis nulla accusamus placeat atque, voluptates esse, quibusdam ad laudantium aliquam dignissimos praesentium quae recusandae alias quam rerum distinctio iste cumque? Sapiente harum itaque exercitationem? Nemo cumque dignissimos enim! Libero ad dolor facere quas et magni tempore itaque cum? Sit distinctio accusamus ipsam? Saepe ipsum, tempore expedita tenetur sunt sapiente nam inventore, ipsam voluptas commodi reprehenderit? Laboriosam magnam aliquam deleniti saepe accusantium non porro.",
  // }))
  await delay(10000)
  return {
    title: 'Post Dedicated',
    body: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae sed amet magnam nihil fugit modi sequi atque error ipsam minima quod debitis at cupiditate ducimus impedit saepe animi eos, id temporibus voluptatum quam tempora? Maxime necessitatibus perspiciatis nulla accusamus placeat atque, voluptates esse, quibusdam ad laudantium aliquam dignissimos praesentium quae recusandae alias quam rerum distinctio iste cumque? Sapiente harum itaque exercitationem? Nemo cumque dignissimos enim! Libero ad dolor facere quas et magni tempore itaque cum? Sit distinctio accusamus ipsam? Saepe ipsum, tempore expedita tenetur sunt sapiente nam inventore, ipsam voluptas commodi reprehenderit? Laboriosam magnam aliquam deleniti saepe accusantium non porro.',
  }
}

export const Route = createFileRoute('/demo2/')({
  loader: async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = (await res.json()) as Array<User>
    const getPost = fetchPost()
    return {
      getPost,
      users,
    }
  },
  component: RouteComponent,
  pendingComponent: () => <LoadingSpinner />,
})

function RouteComponent() {
  const [count, setCount] = useState(0)
  const { getPost, users } = Route.useLoaderData()
  return (
    <div>
      <p className="text-3xl text-rose-500">Hello "/"!</p>
      <p className="text-3xl text-rose-500">Count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>Click me</Button>
      <main>
        <h2 className="mt-8 text-2xl font-bold text-foreground">Users</h2>
        <div className="mt-4 flex flex-col gap-4">
          {users.map((user) => (
            <Link
              to="/demo2/$userId"
              params={{ userId: user.id.toString() }}
              key={user.id}
              viewTransition={true}
              className="flex flex-col gap-1 rounded-lg border p-4 hover:bg-accent hover:ring-2 hover:ring-ring/50 hover:scale-101 transition-all"
            >
              <div>
                <p
                  className="w-fit text-xl font-bold text-foreground"
                  style={{ viewTransitionName: `user-${user.id}` }}
                >
                  {user.name}
                </p>
              </div>
              <p className="text-muted-foreground">{user.email}</p>
              <p className="text-muted-foreground">{user.phone}</p>
              <p className="text-muted-foreground">{user.website}</p>
            </Link>
          ))}
        </div>
      </main>
      <Suspense fallback={<PostFallback />} key={count}>
        <Post getPost={getPost} />
      </Suspense>
    </div>
  )
}

const Post = ({ getPost }: { getPost: ReturnType<typeof fetchPost> }) => {
  const post = use(getPost)
  return (
    <div className="mt-8 flex flex-col gap-4 rounded-lg border p-4">
      <p className="text-center text-3xl font-bold text-foreground">
        {post.title}
      </p>
      <p className="text-xl text-muted-foreground">{post.body}</p>
    </div>
  )
}

const PostFallback = () => {
  const [timer, setTimer] = useState(0)
  const getIntervalId = useEffectEvent(() =>
    setInterval(() => {
      setTimer((t) => {
        return t + 1
      })
    }, 3000),
  )

  useEffect(() => {
    const intervalId = getIntervalId()
    return () => clearInterval(intervalId)
  }, [])

  return (
    <p className="text-center text-3xl text-muted-foreground">
      <LoadingSpinner />({timer}s)
    </p>
  )
}
