import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("cl_user");
    return u ? JSON.parse(u) : null;
  });

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("cl_users") || "[]");
    if (users.find((u) => u.email === email)) return { error: "Email already registered." };
    const newUser = { id: Date.now(), name, email, password, avatar: name[0].toUpperCase(), joined: new Date().toLocaleDateString() };
    users.push(newUser);
    localStorage.setItem("cl_users", JSON.stringify(users));
    localStorage.setItem("cl_user", JSON.stringify(newUser));
    setUser(newUser);
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("cl_users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { error: "Invalid email or password." };
    localStorage.setItem("cl_user", JSON.stringify(found));
    setUser(found);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("cl_user");
    setUser(null);
  };

  const updateProfile = (data) => {
    const updated = { ...user, ...data };
    const users = JSON.parse(localStorage.getItem("cl_users") || "[]");
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) { users[idx] = updated; localStorage.setItem("cl_users", JSON.stringify(users)); }
    localStorage.setItem("cl_user", JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);