// hooks/useAdmin.js
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useAdmin = () => {
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Vérifie si l'admin est connecté via localStorage ou token
    const storedAdmin = localStorage.getItem("admin");
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin));
    }
  }, []);

  const login = (adminData) => {
    localStorage.setItem("admin", JSON.stringify(adminData));
    setAdmin(adminData);
  };

  const logout = () => {
    localStorage.removeItem("admin");
    setAdmin(null);
    navigate("/login");
  };

  return { admin, login, logout };
};
