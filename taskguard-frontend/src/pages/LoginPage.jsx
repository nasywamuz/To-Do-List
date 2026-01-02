import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../containers/LoginForm"
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

function LoginPage() {
  const navigate = useNavigate();
  const { token } = useAuth();

  useEffect(() => {
    if (token) {
      navigate("/home", { replace: true });
    }
  }, [token, navigate]);
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <LoginForm />
        <button className="toggle-link" onClick={() => navigate("/register")}>
          New here? Register an account
        </button>
      </div>
    </div>
  );
}

export default LoginPage;