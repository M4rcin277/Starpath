import { Outlet } from 'react-router'
import NavBar from './NavBar'

function Layout() {
  return (
    <>
      <NavBar />
      <main className="page">
        {/* Tu router wstawia ekran pasujący do adresu */}
        <Outlet />
      </main>
    </>
  )
}

export default Layout
