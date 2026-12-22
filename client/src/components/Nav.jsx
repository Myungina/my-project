import { NavLink } from 'react-router'

// <Nav items={[{ href: '/about', label: '소개' }]} />
function Nav({ items, label = '주 메뉴' }) {
  return (
    <nav className="nav" aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <NavLink to={item.href}>{item.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
