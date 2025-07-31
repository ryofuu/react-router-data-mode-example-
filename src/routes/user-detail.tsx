import { useLoaderData, type LoaderFunction } from 'react-router'

interface UserDetail {
  id: number
  name: string
  email: string
  bio: string
  joinedDate: string
}

export const loader: LoaderFunction = async ({ params }) => {
  await new Promise(resolve => setTimeout(resolve, 400))
  
  const users: Record<string, UserDetail> = {
    '1': {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      bio: 'Frontend developer passionate about React and TypeScript.',
      joinedDate: '2023-01-15'
    },
    '2': {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@example.com',
      bio: 'Full-stack engineer with expertise in Node.js and databases.',
      joinedDate: '2023-03-22'
    },
    '3': {
      id: 3,
      name: 'Carol Williams',
      email: 'carol@example.com',
      bio: 'DevOps specialist focused on cloud infrastructure and CI/CD.',
      joinedDate: '2023-06-10'
    }
  }
  
  const user = users[params?.userId || '']
  if (!user) {
    throw new Response('User not found', { status: 404 })
  }
  
  return user
}

export function Component() {
  const user = useLoaderData<UserDetail>()
  
  return (
    <div>
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Bio:</strong> {user.bio}</p>
      <p><strong>Joined:</strong> {new Date(user.joinedDate).toLocaleDateString()}</p>
    </div>
  )
}