import { useLoaderData } from 'react-router'

interface AboutData {
  title: string
  description: string
  features: string[]
}

export async function loader(): Promise<AboutData> {
  await new Promise(resolve => setTimeout(resolve, 500))
  
  return {
    title: 'About React Router Data Mode',
    description: 'Data mode enables powerful data loading patterns.',
    features: [
      'Automatic data fetching before rendering',
      'Parallel data loading',
      'Built-in loading states',
      'Type-safe data handling'
    ]
  }
}

export function Component() {
  const data = useLoaderData<AboutData>()
  
  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.description}</p>
      <h2>Features:</h2>
      <ul>
        {data.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </div>
  )
}