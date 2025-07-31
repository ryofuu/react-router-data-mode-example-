import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    lazy: () => import('./routes/root'),
    children: [
      {
        index: true,
        lazy: () => import('./routes/home'),
      },
      {
        path: 'about',
        lazy: () => import('./routes/about'),
      },
      {
        path: 'users',
        lazy: () => import('./routes/users'),
        children: [
          {
            path: ':userId',
            lazy: () => import('./routes/user-detail'),
          },
        ],
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
