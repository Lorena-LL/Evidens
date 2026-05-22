import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { BrandMark } from "../../components/BrandMark/BrandMark";
import { validateEmail, validatePassword, validateUsername } from "../../utils/validators";
import "../LoginPage/LoginPage.css";

export default function SignUpPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!username.trim()) {
      newErrors.username = "Username is required";
    } else {
      const err = validateUsername(username);
      if (err) newErrors.username = err.message;
    }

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

  const handleSignUp = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await signup(username, email, password);
      navigate("/");
    } catch {
      setErrors({ general: "Signup failed. Try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-page__left">
        <Link to="/presentation" className="side-panel__brand-link">
          <BrandMark size="lg" />
        </Link>
      </section>

      <section className="auth-page__right">
        <div className="auth-card">
          <h2 className="auth-card__title">Sign Up</h2>

          <div className="auth-form">
            <label className="auth-form__field">
              <span className="auth-form__label">Username</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="auth-form__input"
                placeholder="Enter your username"
              />
              {errors.username && <p className="auth-form__error">{errors.username}</p>}
            </label>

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
                  onClick={handleSignUp}
                  disabled={isLoading}
                  className="auth-btn auth-btn--primary"
                >
                  {isLoading ? "Signing up..." : "Sign up"}
                </button>

                <span className="auth-form__or">or</span>

                <button
                  onClick={() => navigate("/login")}
                  className="auth-btn auth-btn--secondary"
                >
                  Go to Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}