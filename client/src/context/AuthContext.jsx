import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { loginUser, signupUser } from "../services/authService";

const AuthContext = createContext(null);

const storedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("smartComplaintUser"));
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(storedUser);
  const [token, setToken] = useState(localStorage.getItem("smartComplaintToken"));
  const [authLoading, setAuthLoading] = useState(false);

  const persistSession = (data) => {
    localStorage.setItem("smartComplaintToken", data.token);
    localStorage.setItem("smartComplaintUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const login = async (payload) => {
    setAuthLoading(true);
    try {
      const data = await loginUser(payload);
      persistSession(data);
      toast.success("Logged in successfully");
      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const signup = async (payload) => {
    setAuthLoading(true);
    try {
      const data = await signupUser(payload);
      persistSession(data);
      toast.success("Account created successfully");
      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("smartComplaintToken");
    localStorage.removeItem("smartComplaintUser");
    setToken(null);
    setUser(null);
    toast.success("Logged out");
  };

  const value = useMemo(
    () => ({ user, token, isAuthenticated: Boolean(token), authLoading, login, signup, logout }),
    [user, token, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

