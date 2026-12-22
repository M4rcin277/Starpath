import { Outlet } from 'react-router'
import NavBar from './NavBar'

function Layout() {
  return (
    <>
      <NavBar />
      <main className="page">
        {/* The page matching the current URL is rendered here */}
        <Outlet />
      </main>
    </>
  )
}

export default Layout
