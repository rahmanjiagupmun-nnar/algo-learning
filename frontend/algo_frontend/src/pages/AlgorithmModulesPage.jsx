import React from "react";
import { motion } from "framer-motion";
import { Cpu, Code, Layers, Search, TrendingUp, Shuffle } from "lucide-react";
import { Link } from "react-router-dom";

// --- DONNÉES FICTIVES POUR LES MODULES D'ALGORITHMES ---
const mockModules = [
  {
    id: 101,
    title: "Structures de Données Fondamentales",
    icon: Layers,
    difficulty: "Débutant",
    description: "Apprenez à organiser vos données efficacement : tableaux, listes chaînées, piles et files d'attente.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 102,
    title: "Algorithmes de Tri et Recherche",
    icon: Search,
    difficulty: "Intermédiaire",
    description: "Maîtrisez les algorithmes classiques : Tri rapide (QuickSort), Tri fusion (MergeSort), et recherche binaire.",
    color: "from-green-500 to-teal-600",
  },
  {
    id: 103,
    title: "Théorie des Graphes",
    icon: Shuffle,
    difficulty: "Avancé",
    description: "Explorez les chemins et les connexions : algorithmes de Dijkstra, Bellman-Ford, et les arbres couvrants minimaux.",
    color: "from-pink-500 to-red-600",
  },
  {
    id: 104,
    title: "Programmation Dynamique",
    icon: TrendingUp,
    difficulty: "Expert",
    description: "Résolvez des problèmes complexes en les décomposant en sous-problèmes, une technique cruciale en compétition.",
    color: "from-yellow-500 to-orange-600",
  },
  {
    id: 105,
    title: "Algorithmes Gloutons et Diviser pour Régner",
    icon: Cpu,
    difficulty: "Intermédiaire",
    description: "Stratégies pour faire des choix localement optimaux ou diviser les tâches pour la performance.",
    color: "from-purple-500 to-fuchsia-600",
  },
  {
    id: 106,
    title: "Complexité et Notations",
    icon: Code,
    difficulty: "Débutant",
    description: "Comprenez la performance de vos algorithmes avec la notation Grand O (O-notation).",
    color: "from-gray-500 to-slate-600",
  },
];

const ModuleCard = ({ title, icon: Icon, difficulty, description, color }) => {
  // Détermine la classe de la pastille de difficulté
  const difficultyClass = 
    difficulty === "Débutant" ? "bg-blue-600/50 text-blue-200" :
    difficulty === "Intermédiaire" ? "bg-green-600/50 text-green-200" :
    difficulty === "Avancé" ? "bg-pink-600/50 text-pink-200" :
    "bg-yellow-600/50 text-yellow-200";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-xl flex flex-col hover:border-purple-400 transition duration-300 transform hover:translate-y-[-4px]"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-full bg-gradient-to-r ${color} shadow-lg shadow-black/30`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`text-xs px-3 py-1 rounded-full font-semibold ${difficultyClass}`}>
          {difficulty}
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300 text-sm mb-4 flex-grow">
        {description}
      </p>

      <Link 
        // L'URL est construite en remplaçant les espaces par des tirets et en mettant tout en minuscules pour une URL propre
        to={`/modules/${title.replace(/\s/g, '-').toLowerCase()}`}
        className={`mt-auto block text-center py-2 rounded-lg text-white font-medium bg-gradient-to-r ${color} hover:opacity-90 transition duration-300`}
      >
        Explorer le Module
      </Link>
    </motion.div>
  );
};


function AlgorithmModulesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-12 font-sans">
      
      {/* En-tête de la Page */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-3">
          Le Monde des Algorithmes
        </h1>
        <p className="text-xl text-gray-300">
          Choisissez votre parcours parmi les modules fondamentaux.
        </p>
      </motion.header>

      {/* Grille des Modules */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockModules.map((module) => (
            <ModuleCard key={module.id} {...module} />
          ))}
        </div>
      </motion.div>
      
      {/* Bouton de retour ou d'action */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 text-center"
      >
        <Link 
            to="/dashboard"
            className="inline-flex items-center px-6 py-3 bg-white/10 rounded-full text-purple-300 border border-purple-500/50 hover:bg-white/20 transition duration-300"
        >
            <Code className="w-5 h-5 mr-2" />
            Retour au Tableau de Bord
        </Link>
      </motion.div>

    </div>
  );
}

export default AlgorithmModulesPage;