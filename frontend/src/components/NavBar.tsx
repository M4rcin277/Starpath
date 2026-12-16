import { NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Dziś' },
  { to: '/inbox', label: 'Skrzynka' },
  { to: '/goals', label: 'Cele' },
]

function NavBar() {
  return (
    <nav className="navbar">
      <span className="navbar-logo">organizator</span>
      {links.map((link) => (
        // NavLink adds the "active" class when its URL is the current one
        <NavLink key={link.to} to={link.to} end={link.to === '/'}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default NavBar
