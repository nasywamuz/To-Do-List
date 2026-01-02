import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("userToken"));

  const loginUser = (newToken) => {
    localStorage.setItem("userToken", newToken);
    setToken(newToken);
  };

  const logoutUser = () => {
    localStorage.removeItem("userToken");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token: token, loginUser: loginUser, logoutUser: logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};