import { useLoaderData } from 'react-router'

interface HomeData {
  message: string
  timestamp: string
}

export async function loader(): Promise<HomeData> {
  return {
    message: 'Welcome to React Router Data Mode!',
    timestamp: new Date().toISOString()
  }
}

export function Component() {
  const data = useLoaderData<HomeData>()
  
  return (
    <div>
      <h1>{data.message}</h1>
      <p>Page loaded at: {new Date(data.timestamp).toLocaleString()}</p>
    </div>
  )
}