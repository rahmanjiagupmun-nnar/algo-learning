// ComponentChecker.js
// Créez ce fichier temporairement pour vérifier vos imports

import React from 'react';

// Test des imports
console.log("=== Vérification des imports ===");

try {
  const LandingPage = require('./pages/LandingPage').default;
  console.log("✅ LandingPage importé");
} catch (err) {
  console.error("❌ Erreur LandingPage:", err.message);
}

try {
  const LoginPage = require('./pages/LoginPage').default;
  console.log("✅ LoginPage importé");
} catch (err) {
  console.error("❌ Erreur LoginPage:", err.message);
}

try {
  const RegisterPage = require('./pages/RegisterPage').default;
  console.log("✅ RegisterPage importé");
} catch (err) {
  console.error("❌ Erreur RegisterPage:", err.message);
}

try {
  const ModulesPage = require('./pages/ModulesPage').default;
  console.log("✅ ModulesPage importé");
} catch (err) {
  console.error("❌ Erreur ModulesPage:", err.message);
  console.log("💡 Vérifiez que le fichier existe et s'appelle bien 'ModulesPage.jsx' ou 'ModulesPage.js'");
}

try {
  const AdminDashboard = require('./pages/AdminDashboard').default;
  console.log("✅ AdminDashboard importé");
} catch (err) {
  console.error("❌ Erreur AdminDashboard:", err.message);
  console.log("💡 Vérifiez que le fichier existe et s'appelle bien 'AdminDashboard.jsx' ou 'AdminDashboard.js'");
}

try {
  const ModuleContentPage = require('./pages/ModuleContentPage').default;
  console.log("✅ ModuleContentPage importé");
} catch (err) {
  console.error("❌ Erreur ModuleContentPage:", err.message);
  console.log("💡 Vérifiez que le fichier existe et s'appelle bien 'ModuleContentPage.jsx' ou 'ModuleContentPage.js'");
}

console.log("=== Fin de la vérification ===");