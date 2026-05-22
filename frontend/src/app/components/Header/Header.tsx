import { Search, Menu } from "lucide-react";
import "./Header.css";

interface HeaderProps {
  title: string;
  onLogout?: () => void;
  onLogin?: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  isAuthenticated?: boolean;
  onMenuToggle?: () => void;
  menuOpen?: boolean;
}

export function Header({
  title,
  onLogout,
  onLogin,
  searchQuery,
  onSearchChange,
  isAuthenticated = true,
  onMenuToggle,
  menuOpen = false,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__left">
        {onMenuToggle && (
          <button
            onClick={onMenuToggle}
            className={`app-header__menu-btn ${menuOpen ? "app-header__menu-btn--active" : ""}`}
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
        )}
        <p className="app-header__title">{title}</p>
      </div>

      <div className="app-header__right">
        {searchQuery !== undefined && onSearchChange && (
          <div className="app-header__search">
            <Search size={19} className="app-header__search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by version name..."
              className="app-header__search-input"
            />
          </div>
        )}

        <button
          onClick={isAuthenticated ? onLogout : onLogin}
          className="app-header__action-btn"
        >
          {isAuthenticated ? "Log out" : "Log in"}
        </button>
      </div>
    </header>
  );
}