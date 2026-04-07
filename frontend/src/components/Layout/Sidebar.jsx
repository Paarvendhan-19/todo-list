import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiOutlineClipboardList, HiOutlineChartBar, HiOutlineShieldCheck, HiOutlineLogout } from 'react-icons/hi';

export default function Sidebar() {
  const { user, logout } = useAuth();

  const links = [
    { to: '/', icon: <HiOutlineClipboardList />, label: 'Tasks' },
    { to: '/analytics', icon: <HiOutlineChartBar />, label: 'Analytics' },
  ];

  if (user?.role === 'admin') {
    links.push({ to: '/admin', icon: <HiOutlineShieldCheck />, label: 'Admin' });
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">✓</div>
        <span className="sidebar-title">TaskFlow</span>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            end={link.to === '/'}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={logout}>
          <HiOutlineLogout />
          Log out
        </button>
      </div>
    </aside>
  );
}
