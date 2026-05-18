import { Sun, Moon, Flame, UserCircle } from 'lucide-react';

export default function Header({ theme, setTheme, profile, onOpenProfile }) {
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-icon">
            <Flame size={22} />
          </div>
          <h1 className="header-title">
            <span>Calorie</span>Tracker
          </h1>
        </div>
        <div className="header-actions">
          <button
            id="profile-btn"
            className="theme-toggle"
            onClick={onOpenProfile}
            aria-label="Profile settings"
            title="Profile settings"
          >
            <UserCircle size={18} />
          </button>
          {profile && (
            <span className="profile-badge">
              {profile.age}y · {profile.gender === 'male' ? '♂' : '♀'}
            </span>
          )}
          <button
            id="theme-toggle"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
