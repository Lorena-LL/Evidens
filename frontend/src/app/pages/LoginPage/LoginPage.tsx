import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { BrandMark } from "../../components/BrandMark/BrandMark";
import { SidePanel } from "../../components/SidePanel/SidePanel";
import { validateEmail, validatePassword } from "../../utils/validators";
import "./LoginPage.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const validateForm = (): boolean => {
      const newErrors: Record<string, string> = {};
  
      if (!email.trim()) {
        newErrors.email = "Email is required";
      } else {
        const err = validateEmail(email);
        if (err) newErrors.email = err.message;
      }
  
      if (!password.trim()) {
        newErrors.password = "Password is required";
      } else {
        const err = validatePassword(password);
        if (err) newErrors.password = err.message;
      }
  
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };  

  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await login(email, password);
      navigate("/");
    } catch {
      setErrors({ general: "Login failed. Invalid credentials. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {isAuthenticated && isMenuOpen && (
        <>
          <div
            className="auth-page__overlay"
            onClick={() => setIsMenuOpen(false)}
          />
          <SidePanel
            activePage=""
            showBrand={false}
            showProfile={false}
            isAuthenticated={isAuthenticated}
          />
        </>
      )}

      {isAuthenticated && !isMenuOpen && (
        <div className="auth-page__menu">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="auth-page__menu-button"
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      )}

      <section className="auth-page__left">
        <Link to="/presentation" className="side-panel__brand-link">
        <BrandMark size="lg" />
        </Link>
      </section>

      <section className="auth-page__right">
        <div className="auth-card">
          <h2 className="auth-card__title">Login</h2>

          <div className="auth-form">
            <label className="auth-form__field">
              <span className="auth-form__label">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-form__input"
                placeholder="Enter your email"
              />
              {errors.email && <p className="auth-form__error">{errors.email}</p>}
            </label>

            <label className="auth-form__field">
              <span className="auth-form__label">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-form__input"
                placeholder="Enter your password"
              />
              {errors.password && <p className="auth-form__error">{errors.password}</p>}
            </label>

            {errors.general && (
              <p className="auth-form__error">{errors.general}</p>
            )}

            <div className="auth-form__actions-wrap">
              <div className="auth-form__actions">
                <button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="auth-btn auth-btn--primary"
                >
                  {isLoading ? "Logging in..." : "Log in"}
                </button>

                <span className="auth-form__or">or</span>

                <button
                  onClick={() => navigate("/signup")}
                  className="auth-btn auth-btn--secondary"
                >
                  Go to Register
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}