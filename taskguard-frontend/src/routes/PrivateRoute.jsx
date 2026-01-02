import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PrivateRoute({ children }) {
  const { token } = useAuth();

  if (token === null) {
    return <Navigate to="/login" />;
  } else {
    return children;
  }
}

export default PrivateRoute;