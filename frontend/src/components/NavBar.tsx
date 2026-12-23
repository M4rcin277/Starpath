import { NavLink } from 'react-router'
import { formatToday } from '../format'
import styles from './NavBar.module.css'

const links = [
  { to: '/', label: 'Dziś' },
  { to: '/inbox', label: 'Skrzynka' },
  { to: '/goals', label: 'Cele' },
  { to: '/board', label: 'Tablica' },
  { to: '/week', label: 'Tydzień' },
  { to: '/sky', label: 'Twoje niebo' },
]

function NavBar() {
  return (
    <header className={styles.header}>
      <span className={styles.logo}>organizator</span>
      <nav aria-label="Menu główne" className={styles.nav}>
        {links.map((link) => (
          // isActive mówi, czy adres tego linku jest aktualnym adresem
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <span className={styles.date}>{formatToday()}</span>
    </header>
  )
}

export default NavBar
