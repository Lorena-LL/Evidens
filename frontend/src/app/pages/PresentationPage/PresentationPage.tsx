import { useState } from "react";
import { useNavigate } from "react-router";
import { Menu } from "lucide-react";
import { BrandMark } from "../../components/BrandMark/BrandMark";
import { SidePanel } from "../../components/SidePanel/SidePanel";
import { useAuth } from "../../context/AuthContext";
import "./PresentationPage.css";

export default function PresentationPage() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <div className="presentation-page">
      {isAuthenticated && isMenuOpen && (
        <>
          <div
            className="presentation-page__overlay"
            onClick={() => setIsMenuOpen(false)}
          />
          <SidePanel
            activePage=""
            showBrand={false}
            showProfile={true}
            isAuthenticated={isAuthenticated}
          />
        </>
      )}

      <div className="presentation-page__container">
        <div className="presentation-page__topbar">
          {isAuthenticated && !isMenuOpen ? (
            <button
              onClick={() => setIsMenuOpen(true)}
              className="presentation-page__menu-button"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
          ) : (
            <div />
          )}

          <div className="presentation-page__top-actions">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="presentation-page__auth-btn">
                Log out
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="presentation-page__auth-btn"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="presentation-page__auth-btn"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>

        <div className="presentation-page__content-wrap">
          <section className="presentation-page__hero">
            <BrandMark size="xl" className="presentation-page__brand" />

            <p className="presentation-page__title">
              Track. Compare. Validate.
            </p>

            <div className="presentation-page__description">
              <p>
                Let us help you organize training configurations, monitor inference stages, compare model versions, and maintain a complete record of development progress across the entire AI lifecycle
              </p>
              <p>
                Evidens is a centralized platform for managing machine learning experiments, inference pipelines, and model performance history
              </p>

              <div className="presentation-page__credits">
                <p>Use your time wisely bulding the strongest AI solutions</p>
                <p>We take care of the statistics</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}