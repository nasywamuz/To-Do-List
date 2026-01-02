import RegisterForm from "../containers/RegisterForm";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function RegisterPage() {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create your account</h1>
        <RegisterForm />
        <button className="toggle-link" onClick={() => navigate("/login")}>
          Already have an account? Login
        </button>
      </div>
    </div>
  );
}

export default RegisterPage;