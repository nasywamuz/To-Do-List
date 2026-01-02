import { useState } from "react";
import { loginApi } from "../api/authService";
import { useAuth } from "../context/AuthContext";
import { isEmailValid } from "../utils/checkEmail";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (isEmailValid(email) === false) {
      setErrorMsg("Email address is not valid");
      return;
    }

    setLoading(true);
    try {
      const result = await loginApi(email, password);
      loginUser(result.data.token);
      navigate("/home");
    } catch (err) {
      setErrorMsg(err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleLogin}>
      {errorMsg !== "" && <div className="error-box">{errorMsg}</div>}

      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />
      </div>

      <button type="submit" className="btn-auth" disabled={loading}>
        {loading === true ? "Please wait..." : "Login"}
      </button>
    </form>
  );
}

export default LoginForm;