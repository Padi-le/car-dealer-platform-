
type PageId = 'home' | 'cars' | 'parts'

const navPages: { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'cars', label: 'Cars', href: '/cars' },
  { id: 'parts', label: 'Parts', href: '/parts' },
]

export default function Navbar() {
  const path = window.location.pathname
  const activePage: PageId =
    path === '/cars' ? 'cars' : path === '/parts' ? 'parts' : 'home'

  return (
    <nav className="main-nav" aria-label="Main navigation">
      {navPages.map((page) => (
            <a
            key={page.id}
            href={page.href}
            className={activePage === page.id ? 'nav-link active' : 'nav-link'}
            aria-current={activePage === page.id ? 'page' : undefined}
            >
            {page.label}
            </a>
        ))}

        <a className="profile-button" href="/profile">
        <span aria-hidden="true">👤</span> Profile
        </a>
    </nav>
  )
}