import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';

export default function Navbar() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
        {theme === 'light' ? <HiOutlineMoon /> : <HiOutlineSun />}
      </button>
      <div className="navbar-user">
        <div className="navbar-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <span className="navbar-name">{user?.name}</span>
      </div>
    </header>
  );
}
