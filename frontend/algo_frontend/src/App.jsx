// App.js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages publiques
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Api from "./pages/Api";

// Pages protégées
import ModulesPage from "./pages/ModulesPage";
import AdminDashboard from "./pages/AdminDashboard";
import ModuleContentPage from "./pages/ModuleContentPage";

// Composant de protection des routes
const PrivateRoute = ({ children, adminOnly = false }) => {
  const token = localStorage.getItem("authToken");
  
  console.log("🔍 PrivateRoute - Token présent:", !!token, "adminOnly:", adminOnly);
  
  // Pas de token → redirection vers login
  if (!token) {
    console.log("❌ Pas de token, redirection vers /login");
    return <Navigate to="/login" replace />;
  }

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    console.log("✅ Token décodé:", payload);
    
    // Vérifier expiration
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      console.log("❌ Token expiré");
      localStorage.removeItem("authToken");
      return <Navigate to="/login" replace />;
    }

    const isAdmin = payload.is_staff === true 
                 || payload.is_superuser === true 
                 || payload.role === "admin" 
                 || payload.user_type === "admin";
    console.log("👤 isAdmin:", isAdmin);

    // 🔐 Si la route est réservée aux admins uniquement
    if (adminOnly && !isAdmin) {
      console.log("❌ User tente d'accéder au Dashboard, redirection vers /modules");
      return <Navigate to="/modules" replace />;
    }

    console.log("✅ Accès autorisé à la route");
    return children;

  } catch (err) {
    console.error("❌ Erreur décodage token:", err);
    localStorage.removeItem("authToken");
    return <Navigate to="/login" replace />;
  }
};

function App() {
  console.log("🚀 App component mounted");
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/list" element={<Api />} />

        {/* Routes accessibles aux USERS et ADMINS */}
        <Route
          path="/modules"
          element={
            <PrivateRoute>
              <ModulesPage />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/modules/:moduleId/content"
          element={
            <PrivateRoute>
              <ModuleContentPage />
            </PrivateRoute>
          }
        />

        {/* Routes réservées aux ADMINS uniquement */}
        <Route
          path="/Dashboard"
          element={
            <PrivateRoute adminOnly={true}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        {/* Route 404 - redirection vers home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;