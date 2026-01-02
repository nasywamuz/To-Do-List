import { useState } from "react";
import { registerApi } from "../api/authService";
import { useNavigate } from "react-router-dom";
import AuthInput from "../components/AuthInput";

function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
    setErrorMsg("Password must be at least 6 characters");
    return;
  }
    try {
      await registerApi(username, email, password);
      alert("Account created! Now you can login.");
      navigate("/login");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      {errorMsg && <div className="error-box">{errorMsg}</div>}

      <AuthInput
        label="Username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Choose a username"
      />

      <AuthInput
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="yourname@example.com"
      />

      <AuthInput
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Minimum 6 characters"
      />

      <button type="submit" className="btn-auth" disabled={isLoading}>
        {isLoading ? "Creating account..." : "Create Account"}
      </button>
    </form>
  );
}

export default RegisterForm;