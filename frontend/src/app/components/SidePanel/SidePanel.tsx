import imgEllipse1 from "../../../assets/profile_pic1.jpg";
import { Link } from "react-router";
import { BarChart3, Layers3, LayoutDashboard, Sparkles } from "lucide-react";
import { BrandMark } from "../BrandMark/BrandMark";
import { STORAGE_KEYS } from "../../utils/api";
import "./SidePanel.css";

function Profile({ userName }: { userName?: string }) {
  const displayName = userName || localStorage.getItem(STORAGE_KEYS.USERNAME) || "User";
  
  return (
    <div className="side-panel__profile">
      <img
        alt="Profile"
        className="side-panel__profile-image"
        src={imgEllipse1}
      />
      <p className="side-panel__profile-name">{displayName}</p>
    </div>
  );
}

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  to: string;
}

function NavButton({ icon, label, isActive = false, to }: NavButtonProps) {
  return (
    <Link
      to={to}
      className={`side-panel__nav-btn ${isActive ? "side-panel__nav-btn--active" : ""}`}
    >
      <div className="side-panel__nav-icon">{icon}</div>
      <p className="side-panel__nav-label">{label}</p>
    </Link>
  );
}

interface SidePanelProps {
  activePage?: string;
  showProfile?: boolean;
  showBrand?: boolean;
  isAuthenticated?: boolean;
  isOpen?: boolean;
}

export function SidePanel({
  activePage = "dashboard",
  showProfile = true,
  showBrand = true,
  isAuthenticated,
  isOpen = true,
}: SidePanelProps) {
  const canAccessAdminLinks = isAuthenticated ?? showProfile;

  return (
    <aside className={`side-panel ${isOpen ? "side-panel--open" : ""}`}>
      {showBrand && (
        <Link to="/presentation" className="side-panel__brand-link">
          <BrandMark size="md" />
        </Link>
      )}

      <div
        className={`side-panel__content ${
          showProfile || showBrand
            ? "side-panel__content--default"
            : "side-panel__content--compact"
        }`}
      >
        {showProfile && <Profile />}

        <nav className="side-panel__nav">
          <NavButton
            icon={<LayoutDashboard size={18} />}
            label="Dashboard"
            isActive={activePage === "dashboard"}
            to="/dashboard"
          />

          {canAccessAdminLinks && (
            <>
              <NavButton
                icon={<Sparkles size={18} />}
                label="New Inference"
                isActive={activePage === "new-inference"}
                to="/new-inference"
              />
              <NavButton
                icon={<Layers3 size={18} />}
                label="New Version"
                isActive={activePage === "new-version"}
                to="/new-version"
              />
            </>
          )}

          <NavButton
            icon={<BarChart3 size={18} />}
            label="Overview"
            isActive={activePage === "overview"}
            to="/overview"
          />
        </nav>
      </div>
    </aside>
  );
}