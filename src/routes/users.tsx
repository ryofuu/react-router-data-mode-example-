import { Outlet, Link, useLoaderData } from 'react-router'

interface User {
  id: number
  name: string
  email: string
}

export async function loader(): Promise<User[]> {
  await new Promise(resolve => setTimeout(resolve, 300))
  
  return [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
    { id: 3, name: 'Carol Williams', email: 'carol@example.com' },
  ]
}

export function Component() {
  const users = useLoaderData<User[]>()
  
  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <div>
        <h2>Users</h2>
        <ul>
          {users.map(user => (
            <li key={user.id}>
              <Link to={`/users/${user.id}`}>{user.name}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
    </div>
  )
}