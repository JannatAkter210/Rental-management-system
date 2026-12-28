import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext({
  user: null,
  loading: false,
  loginUser: () => {},
  logoutUser: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("rentspace_user");
      if (savedUser && savedUser !== "undefined" && savedUser !== "null") {
        setUser(JSON.parse(savedUser));
      } else {
        localStorage.removeItem("rentspace_user");
      }
    } catch {
      localStorage.removeItem("rentspace_user");
      localStorage.removeItem("rentspace_token");
    } finally {
      setLoading(false);
    }
  }, []);

  const loginUser = (userData, token) => {
    if (token) {
      localStorage.setItem("rentspace_token", token);
    }
    if (userData) {
      localStorage.setItem("rentspace_user", JSON.stringify(userData));
      setUser(userData);
    }
  };

  const logoutUser = () => {
    localStorage.removeItem("rentspace_token");
    localStorage.removeItem("rentspace_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
