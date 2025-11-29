import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validation côté client
    if (!email || !password) {
      setError("Veuillez saisir votre email et votre mot de passe.");
      setLoading(false);
      return;
    }

    // Validation format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Veuillez saisir une adresse email valide.");
      setLoading(false);
      return;
    }

    try {
      // 📡 Appel API login
      const res = await axios.post(
        "http://localhost:8000/api/users/login/", 
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 10000, // Timeout de 10 secondes
        }
      );

      console.log("✅ Réponse login :", res.data);

      // Vérifier la présence du token
      if (!res.data.access) {
        throw new Error("Le token n'a pas été renvoyé par le serveur");
      }

      // 💾 Stockage du token JWT
      localStorage.setItem("authToken", res.data.access);

      // 🔓 Décodage du token pour récupérer le rôle
      let payload;
      try {
        payload = JSON.parse(atob(res.data.access.split(".")[1]));
        console.log("📝 Payload décodé COMPLET:", payload);
        console.log("🔑 Toutes les clés du payload:", Object.keys(payload));
        console.log("🔑 is_staff:", payload.is_staff);
        console.log("🔑 is_superuser:", payload.is_superuser);
        console.log("🔑 role:", payload.role);
        console.log("🔑 user_type:", payload.user_type);
      } catch (err) {
        console.error("❌ Erreur décodage token :", err);
        throw new Error("Impossible de décoder le token");
      }

      // 🎯 Vérifier le rôle et rediriger
      // Essayer plusieurs clés possibles pour détecter le rôle admin
      const isAdmin = payload.is_staff === true 
                   || payload.is_superuser === true 
                   || payload.role === "admin" 
                   || payload.user_type === "admin";

      console.log(`🚀 isAdmin: ${isAdmin}, Redirection vers ${isAdmin ? "/Dashboard" : "/modules"}`);

      // Redirection immédiate selon le rôle
      if (isAdmin) {
        console.log("→ Navigation vers Dashboard");
        navigate("/Dashboard", { replace: true });
      } else {
        console.log("→ Navigation vers modules");
        navigate("/modules", { replace: true });
      }

    } catch (err) {
      console.error("❌ Erreur login :", err);

      // Gestion des différents types d'erreurs
      if (err.code === "ECONNABORTED") {
        setError("La connexion a expiré. Veuillez réessayer.");
      } else if (err.response) {
        // Erreur de réponse du serveur
        const errorMessage = err.response.data?.detail 
          || err.response.data?.message 
          || "Email ou mot de passe incorrect.";
        setError(errorMessage);
      } else if (err.request) {
        // Pas de réponse du serveur
        setError("Impossible de contacter le serveur. Vérifiez votre connexion.");
      } else {
        // Autre erreur
        setError(err.message || "Une erreur est survenue. Veuillez réessayer.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl"
      >
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-center mb-8">
          Se connecter
        </h2>

        {/* Message d'erreur amélioré */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 bg-red-800/50 text-red-300 rounded-lg mb-4 text-sm font-medium border border-red-500 flex items-start gap-2"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="text-gray-300 block mb-2 text-sm font-medium">
              Adresse Email
            </label>
            <div className="flex items-center bg-white/10 border border-white/20 rounded-xl px-3 focus-within:border-purple-400 transition-colors duration-200">
              <Mail className="w-5 h-5 text-gray-400" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(""); // Effacer l'erreur lors de la saisie
                }}
                disabled={loading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="text-gray-300 block mb-2 text-sm font-medium">
              Mot de passe
            </label>
            <div className="flex items-center bg-white/10 border border-white/20 rounded-xl px-3 focus-within:border-purple-400 transition-colors duration-200">
              <Lock className="w-5 h-5 text-gray-400" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(""); // Effacer l'erreur lors de la saisie
                }}
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer ml-2 text-gray-400 p-1 hover:text-white transition duration-200 focus:outline-none"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                disabled={loading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Lien mot de passe oublié (optionnel) */}
          <div className="text-right">
            <Link 
              to="/forgot-password" 
              className="text-sm text-purple-400 hover:text-purple-300 transition"
            >
              Mot de passe oublié ?
            </Link>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading || !email || !password}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className={`w-full py-3 rounded-xl text-white font-semibold transition duration-300 flex items-center justify-center ${
              loading || !email || !password
                ? "bg-gray-700 cursor-not-allowed opacity-70"
                : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/50"
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Connexion en cours...
              </>
            ) : (
              "Se connecter"
            )}
          </motion.button>
        </form>

        {/* Lien inscription */}
        <p className="text-gray-400 text-center mt-6 text-sm">
          Pas encore de compte ?{" "}
          <Link 
            to="/register" 
            className="text-pink-400 hover:text-pink-300 font-semibold cursor-pointer transition underline-offset-2 hover:underline"
          >
            Créer un compte
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default LoginPage;