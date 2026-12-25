import { Outlet } from 'react-router'
import NavBar from './NavBar'
import styles from './Layout.module.css'

function Layout() {
  return (
    <div className={styles.layout}>
      <NavBar />
      <main>
        {/* Tu router wstawia ekran pasujący do adresu */}
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
