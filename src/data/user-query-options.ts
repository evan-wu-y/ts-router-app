import { queryOptions } from '@tanstack/react-query'

export const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))

export const fetchUser = async (userId: string) => {
  await delay(4000)
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  )
  const user = (await res.json()) as User
  return user
}

export const userQueryOptions = (userId: string) =>
  queryOptions({
    queryKey: ['posts', { userId }],
    queryFn: () => fetchUser(userId),
  })

export interface User {
  id: number
  name: string
  username: string
  email: string
  address: Address
  phone: string
  website: string
  company: Company
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: Geo
}

export interface Geo {
  lat: string
  lng: string
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}
