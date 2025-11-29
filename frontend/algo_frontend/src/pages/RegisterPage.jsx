import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Mail, Lock, UserPlus, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; 

// Nous assumons que useNavigate est disponible dans cet environnement pour la simulation.
// Si React Router n'est pas utilisé, une fonction simple de simulation est utilisée comme fallback.
const useNavigationFallback = () => (path) => console.log(`[NAVIGATION] Redirection simulée vers ${path}.`);

function RegisterPage() {
  // Utilisation de useNavigate si disponible, sinon fallback pour la simulation
  const navigate = typeof useNavigate === 'function' ? useNavigate() : useNavigationFallback();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "", 
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false); // AJOUT: État de chargement
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  // Validation en direct et mise à jour de l'état du bouton
  useEffect(() => {
    const newErrors = {};

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email invalide";
    }

    if (form.password && form.password.length < 8) {
      newErrors.password = "Le mot de passe doit contenir au moins 8 caractères";
    }

    if (form.confirmPassword && form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }
    
    // Mettre à jour les erreurs du frontend et fusionner avec les erreurs du backend
    setErrors(prev => {
        const dynamicErrors = {};
        if (newErrors.email) dynamicErrors.email = newErrors.email;
        if (newErrors.password) dynamicErrors.password = newErrors.password;
        if (newErrors.confirmPassword) dynamicErrors.confirmPassword = newErrors.confirmPassword;
        
        // Conserver les erreurs générales ou autres erreurs du backend
        return {
            ...prev,
            ...dynamicErrors,
            general: prev.general // Garder l'erreur générale du backend si elle existe
        };
    });

    // Le bouton est désactivé si un champ est vide OU s'il y a des erreurs de validation OU si ça charge
    setIsButtonDisabled(
      loading ||
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword ||
      Object.keys(newErrors).length > 0 // Basé sur les erreurs du frontend
    );
  }, [form, loading]); // Dépend de loading

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess("");
    // Effacer les erreurs spécifiques au champ ou l'erreur générale lorsque l'utilisateur tape
    setErrors(prev => ({ ...prev, general: undefined, [e.target.name]: undefined })); 
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");
    setLoading(true); // Début du chargement

    try {
      // Endpoint réel de l'utilisateur
      const API_URL = "http://localhost:8000/api/users/register/";
      
      await axios.post(API_URL, {
        name: form.name,
        email: form.email,
        password: form.password,
        confirm_password: form.confirmPassword, // Utilisation du nom de champ Django
      });

      setSuccess("Compte créé avec succès ! Redirection vers la connexion...");
      setForm({ name: "", email: "", password: "", confirmPassword: "" });

      // Redirection après succès
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      console.error("Django API Registration Error:", err.response?.data);
      
      const responseData = err.response?.data;
      
      if (responseData) {
        const formattedErrors = {};
        
        // Mappage des erreurs DRF (qui peuvent être des tableaux de messages)
        Object.keys(responseData).forEach(key => {
            const errorValue = responseData[key];
            if (Array.isArray(errorValue) && errorValue.length > 0) {
                formattedErrors[key] = errorValue[0];
            } else if (typeof errorValue === 'string') {
                 formattedErrors[key] = errorValue;
            }
        });

        // Gérer les erreurs non liées aux champs (non_field_errors)
        if (responseData.non_field_errors) {
            formattedErrors.general = responseData.non_field_errors[0];
        } else if (formattedErrors.general) {
            // Utiliser l'erreur 'general' si elle a été fournie
        } else {
             formattedErrors.general = "Une erreur de validation du serveur s'est produite.";
        }
        
        setErrors(formattedErrors);
      } else {
        // Erreur réseau (serveur injoignable, CORS, etc.)
        setErrors({ 
            general: `Erreur réseau ou du serveur. Vérifiez que Django est lancé sur ${API_URL}.`
        });
      }
    } finally {
      setLoading(false); // Fin du chargement
    }
  };
  
  // --- Fonctions de style pour un look soigné (Réutilisation et Amélioration) ---
  const getInputContainerClass = (fieldName) => {
    // Vérifie si l'erreur vient du backend (err.response?.data) ou du frontend
    const hasError = !!errors[fieldName];
    
    let classes = "flex items-center bg-white/10 border rounded-xl px-3 transition duration-300";
    
    if (hasError) {
      // Style d'erreur premium
      classes += " border-red-500 ring-2 ring-red-500/50 shadow-md shadow-red-500/20";
    } else {
      // Style normal avec effet de focus premium
      classes += " border-white/20 focus-within:border-purple-400 focus-within:ring-1 focus-within:ring-purple-400";
    }
    return classes;
  };
  
  const getInputClass = () => "w-full bg-transparent p-3 outline-none text-white placeholder-gray-400";


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl transition duration-500 ease-in-out transform hover:shadow-2xl hover:scale-[1.01]"
      >
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-center mb-8">
          Créer un compte
        </h2>

        {/* Affichage des messages (Style amélioré) */}
        {errors.general && <div className="p-3 bg-red-800/50 text-red-300 text-center rounded-lg mb-4 text-sm font-medium border border-red-500">{errors.general}</div>}
        {success && <div className="p-3 bg-green-800/50 text-green-300 text-center rounded-lg mb-4 text-sm font-medium border border-green-500">{success}</div>}
        
        <form onSubmit={handleRegister} className="space-y-5">

          {/* Name */}
          <div>
            <label htmlFor="name" className="text-gray-300 block mb-1 text-sm font-medium">Nom</label>
            <div className={getInputContainerClass("name")}>
              <UserPlus className={`w-5 h-5 transition-colors ${errors.name ? 'text-red-400' : 'text-gray-400'}`} />
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Votre nom"
                className={getInputClass()}
                value={form.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <p className="text-red-400 text-xs mt-1 font-semibold">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="text-gray-300 block mb-1 text-sm font-medium">Email</label>
            <div className={getInputContainerClass("email")}>
              <Mail className={`w-5 h-5 transition-colors ${errors.email ? 'text-red-400' : 'text-gray-400'}`} />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Votre email"
                className={getInputClass()}
                value={form.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <p className="text-red-400 text-xs mt-1 font-semibold">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="text-gray-300 block mb-1 text-sm font-medium">Mot de passe</label>
            <div className={getInputContainerClass("password")}>
              <Lock className={`w-5 h-5 transition-colors ${errors.password ? 'text-red-400' : 'text-gray-400'}`} />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Mot de passe (minimum 8 caractères)"
                className={getInputClass()}
                value={form.password}
                onChange={handleChange}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer ml-2 text-gray-400 p-1 hover:text-white transition duration-200"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </span>
            </div>
            {errors.password && <p className="text-red-400 text-xs mt-1 font-semibold">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="text-gray-300 block mb-1 text-sm font-medium">Confirmer le mot de passe</label>
            <div className={getInputContainerClass("confirmPassword")}>
              <Lock className={`w-5 h-5 transition-colors ${errors.confirmPassword ? 'text-red-400' : 'text-gray-400'}`} />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Confirmer mot de passe"
                className={getInputClass()}
                value={form.confirmPassword}
                onChange={handleChange}
              />
              <span
                onClick={() => setShowConfirm(!showConfirm)}
                className="cursor-pointer ml-2 text-gray-400 p-1 hover:text-white transition duration-200"
              >
                {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </span>
            </div>
            {errors.confirmPassword && <p className="text-red-400 text-xs mt-1 font-semibold">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            disabled={isButtonDisabled || loading}
            className={`w-full py-3 rounded-xl text-white font-semibold transition duration-300 flex items-center justify-center space-x-2 ${
              isButtonDisabled || loading
                ? "bg-gray-700 cursor-not-allowed opacity-70"
                : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:scale-[1.01] shadow-lg shadow-purple-900/50"
            }`}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <span>Créer mon compte</span>
            )}
          </button>
        </form>

        <p className="text-gray-400 text-center mt-6 text-sm">
          Vous avez déjà un compte ?{" "}
          <Link to="/login" className="text-pink-400 hover:text-pink-300 cursor-pointer transition">
            Se connecter
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default RegisterPage;