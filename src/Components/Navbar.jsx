import logo from '../assets/logo-GdqARQRt.png'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <header className="site-header" dir="rtl">
      <Link className="site-brand" to="/" aria-label="عدسة - الصفحة الرئيسية">
        <img src={logo} alt="" />
        <span>
          <strong>عدسة</strong>
          <small>عالم التصوير الفوتوغرافي</small>
        </span>
      </Link>

      <nav className="site-nav" aria-label="التنقل الرئيسي">
        <Link className={pathname === '/' ? 'active' : ''} to="/">
          الرئيسية
        </Link>
        <Link className={pathname === '/blog' ? 'active' : ''} to="/blog">
          المدونة
        </Link>
        <Link className={pathname === '/about' ? 'active' : ''} to="/about">
          من نحن
        </Link>
      </nav>

      <div className="site-header-actions">
        <Link className="site-search-link" to="/blog" aria-label="ابحث في المقالات">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </Link>
        <Link className="site-start-button" to="/blog">
          ابدأ القراءة
        </Link>
      </div>
    </header>
  )
}