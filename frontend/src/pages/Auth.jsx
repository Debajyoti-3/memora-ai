import { useState } from "react";
import { authAPI } from "../services/api";
import { MemoraLogo, EyeIcon, EyeOffIcon } from "../components/common/Icons";
import { showAppToast } from "../services/errorParser";
import { MESSAGES } from "../constants/messages";

export const Auth = ({ setUser, setView, navigateToPrivacy }) => {
  const [authMode, setAuthMode] = useState("login");
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [authFormData, setAuthFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowPassword(false);

    try {
      if (authMode === "signup") {
        if (!agreedToPrivacy) {
          showAppToast.warning(MESSAGES.AUTH.PRIVACY_POLICY_REQUIRED);
          setIsLoading(false);
          return;
        }

        await authAPI.signup(
          authFormData.fullName,
          authFormData.email,
          authFormData.password
        );

        setAuthMode("login");
        setAuthFormData({ fullName: "", email: "", password: "" });
        showAppToast.success(MESSAGES.AUTH.SIGNUP_SUCCESS);
      } else {
        const result = await authAPI.login(
          authFormData.email,
          authFormData.password
        );

        const loggedUser = {
          id: result.data._id,
          email: result.data.email,
          fullName: result.data.fullName,
        };

        localStorage.setItem("memora_user", JSON.stringify(loggedUser));
        setUser(loggedUser);
        setView("dashboard");
        showAppToast.success(MESSAGES.AUTH.SIGNIN_SUCCESS(loggedUser.fullName));
      }
    } catch (err) {
      showAppToast.error(err, {
        context: authMode === "signup" ? "Account creation" : "Sign in",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card anim-slide-up">
        <div style={{ textAlign: "left", marginBottom: "16px" }}>
          <button
            className="btn btn-text text-link"
            onClick={() => setView("landing")}
            style={{
              padding: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "13px",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to homepage
          </button>
        </div>

        <div className="auth-header">
          <div className="auth-logo">
            <MemoraLogo size={36} style={{ color: "var(--color-primary)" }} />
          </div>
          <h1 className="auth-title">Memora AI</h1>
          <p className="auth-subtitle">
            {authMode === "login"
              ? "Welcome back. Pick up your train of thought."
              : "A little space for your ideas. Make it yours."}
          </p>
        </div>

        <form onSubmit={handleAuthSubmit} className="auth-form">
          {authMode === "signup" && (
            <div className="input-group">
              <label className="input-label" htmlFor="fullName">
                Full Name
              </label>
              <input
                id="fullName" autoComplete="name"
                type="text"
                className="text-input"
                placeholder="e.g. Claude Shannon"
                required
                disabled={isLoading}
                value={authFormData.fullName}
                onChange={(e) =>
                  setAuthFormData((prev) => ({
                    ...prev,
                    fullName: e.target.value,
                  }))
                }
              />
            </div>
          )}

          <div className="input-group">
            <label className="input-label" htmlFor="email">
              Email address
            </label>
            <input
              id="email" autoComplete="email"
              type="email"
              className="text-input"
              placeholder="you@domain.com"
              required
              disabled={isLoading}
              value={authFormData.email}
              onChange={(e) =>
                setAuthFormData((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="password">
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                id="password" autoComplete={authMode === "login" ? "current-password" : "new-password"}
                type={showPassword ? "text" : "password"}
                className="text-input"
                placeholder="••••••••"
                required
                disabled={isLoading}
                value={authFormData.password}
                onChange={(e) =>
                  setAuthFormData((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
                disabled={isLoading}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
            {authMode === "signup" && (
              <span
                style={{
                  fontSize: "11px",
                  color: "var(--color-muted-soft)",
                  marginTop: "4px",
                  textAlign: "left",
                }}
              >
                At least 8 characters with upper, lower, number & symbol.
              </span>
            )}
          </div>

          {authMode === "signup" && (
            <div
              className="input-group"
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: "8px",
                marginTop: "4px",
              }}
            >
              <input
                id="agreePrivacy"
                type="checkbox"
                style={{
                  width: "16px",
                  height: "16px",
                  accentColor: "var(--color-primary)",
                  cursor: "pointer",
                }}
                required
                checked={agreedToPrivacy}
                onChange={(e) => setAgreedToPrivacy(e.target.checked)}
              />
              <label
                htmlFor="agreePrivacy"
                style={{
                  fontSize: "13px",
                  color: "var(--color-body)",
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                I agree to the{" "}
                <button
                  type="button"
                  className="text-link"
                  onClick={navigateToPrivacy}
                  style={{
                    padding: 0,
                    border: "none",
                    background: "none",
                    fontSize: "inherit",
                    cursor: "pointer",
                    verticalAlign: "baseline",
                  }}
                >
                  Privacy Policy
                </button>
              </label>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading || (authMode === "signup" && !agreedToPrivacy)}
            style={{ width: "100%", height: "42px", marginTop: "8px" }}
          >
            {isLoading
              ? "Connecting..."
              : authMode === "login"
              ? "Sign In"
              : "Create Account"}
          </button>
        </form>

        <div className="auth-footer">
          {authMode === "login" ? (
            <>
              New to Memora?{" "}
              <button
                className="text-link btn-text"
                disabled={isLoading}
                onClick={() => {
                  setAuthMode("signup");
                  setShowPassword(false);
                }}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Have an account?{" "}
              <button
                className="text-link btn-text"
                disabled={isLoading}
                onClick={() => {
                  setAuthMode("login");
                  setShowPassword(false);
                }}
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
