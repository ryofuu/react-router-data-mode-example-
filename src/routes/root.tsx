import { Outlet, Link } from 'react-router'

export function Component() {
  return (
    <div>
      <nav style={{ borderBottom: '1px solid #ccc', paddingBottom: '1rem' }}>
        <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
        <Link to="/about" style={{ marginRight: '1rem' }}>About</Link>
        <Link to="/users">Users</Link>
      </nav>
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
    </div>
  )
}