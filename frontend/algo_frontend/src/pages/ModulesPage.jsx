import { useState, useEffect } from "react";
import { 
  BookOpen, 
  Lock, 
  CheckCircle, 
  Clock, 
  Trophy, 
  Star,
  ChevronRight,
  Code,
  Brain,
  Zap,
  Target,
  Activity,
  Award,
  Menu,
  X,
  User,
  BarChart3,
  TrendingUp,
  Flame,
  Calendar
} from "lucide-react";

function ModulesPage() {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  
  const [userInfo] = useState({
    name: "Marie Dupont",
    email: "marie@example.com",
    level: 5,
    currentXP: 850,
    xpToNextLevel: 1000,
    totalXP: 3450,
    completedModules: 3,
    totalModules: 10,
    streak: 7,
    studyTime: 145,
    joinDate: "15 Oct 2024",
    avgScore: 85
  });

  // Statistiques hebdomadaires
  const weeklyStats = [
    { day: "Lun", minutes: 45, lessons: 2 },
    { day: "Mar", minutes: 30, lessons: 1 },
    { day: "Mer", minutes: 60, lessons: 3 },
    { day: "Jeu", minutes: 0, lessons: 0 },
    { day: "Ven", minutes: 40, lessons: 2 },
    { day: "Sam", minutes: 70, lessons: 3 },
    { day: "Dim", minutes: 55, lessons: 2 },
  ];

  const maxMinutes = Math.max(...weeklyStats.map(s => s.minutes));

  // Progression par catégorie
  const categoryProgress = [
    { name: "Variables", progress: 100, color: "bg-blue-500" },
    { name: "Conditions", progress: 80, color: "bg-green-500" },
    { name: "Boucles", progress: 60, color: "bg-purple-500" },
    { name: "Fonctions", progress: 40, color: "bg-orange-500" },
    { name: "Tableaux", progress: 0, color: "bg-red-500" },
  ];

  // Badges
  const badges = [
    { name: "Première Leçon", icon: "🎓", earned: true },
    { name: "Série de 7 jours", icon: "🔥", earned: true },
    { name: "10 Leçons", icon: "📚", earned: true },
    { name: "Quiz Parfait", icon: "💯", earned: true },
    { name: "25 Leçons", icon: "🏆", earned: false },
    { name: "Expert Boucles", icon: "🎯", earned: false },
  ];

  const modulesData = [
    {
      id: 1,
      title: "Introduction aux Algorithmes",
      description: "Découvrez les concepts fondamentaux de l'algorithmique",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      lessons: 5,
      quizzes: 3,
      exercises: 4,
      duration: "2h 30min",
      difficulty: "Débutant",
      xp: 250,
      isUnlocked: true,
      progress: 100,
      completed: true,
    },
    {
      id: 2,
      title: "Variables et Types de Données",
      description: "Maîtrisez les variables, constantes et types de données",
      icon: Code,
      color: "from-green-500 to-emerald-500",
      lessons: 6,
      quizzes: 4,
      exercises: 5,
      duration: "3h",
      difficulty: "Débutant",
      xp: 300,
      isUnlocked: true,
      progress: 100,
      completed: true,
    },
    {
      id: 3,
      title: "Structures Conditionnelles",
      description: "Apprenez à prendre des décisions dans vos algorithmes",
      icon: Target,
      color: "from-purple-500 to-pink-500",
      lessons: 7,
      quizzes: 5,
      exercises: 6,
      duration: "3h 30min",
      difficulty: "Débutant",
      xp: 350,
      isUnlocked: true,
      progress: 65,
      completed: false,
    },
    {
      id: 4,
      title: "Boucles et Itérations",
      description: "Répétez des actions efficacement avec les boucles",
      icon: Activity,
      color: "from-orange-500 to-red-500",
      lessons: 8,
      quizzes: 6,
      exercises: 7,
      duration: "4h",
      difficulty: "Intermédiaire",
      xp: 400,
      isUnlocked: true,
      progress: 25,
      completed: false,
    },
    {
      id: 5,
      title: "Fonctions et Procédures",
      description: "Organisez votre code avec des fonctions réutilisables",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      lessons: 6,
      quizzes: 4,
      exercises: 5,
      duration: "3h 30min",
      difficulty: "Intermédiaire",
      xp: 350,
      isUnlocked: false,
      progress: 0,
      completed: false,
    },
    {
      id: 6,
      title: "Tableaux et Listes",
      description: "Gérez des collections de données efficacement",
      icon: BookOpen,
      color: "from-indigo-500 to-purple-500",
      lessons: 9,
      quizzes: 6,
      exercises: 8,
      duration: "4h 30min",
      difficulty: "Intermédiaire",
      xp: 450,
      isUnlocked: false,
      progress: 0,
      completed: false,
    },
  ];

  useEffect(() => {
    setTimeout(() => {
      setModules(modulesData);
      setLoading(false);
    }, 800);
  }, []);

  const handleModuleClick = (module) => {
    if (module.isUnlocked) {
      console.log(`Navigation vers /modules/${module.id}/content`);
      // window.location.href = `/modules/${module.id}/content`;
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Débutant":
        return "bg-green-100 text-green-700 border-green-300";
      case "Intermédiaire":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Avancé":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Sidebar Dashboard */}
      <div className={`fixed top-0 left-0 h-full bg-white shadow-2xl z-50 transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } w-80 overflow-y-auto`}>
        {/* Header Sidebar */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Mon Dashboard</h2>
            <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-white/20 rounded-lg transition">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl font-bold border-2 border-white">
              {userInfo.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-bold text-lg">{userInfo.name}</h3>
              <p className="text-sm opacity-90">Niveau {userInfo.level}</p>
            </div>
          </div>

          {/* Barre XP */}
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Niveau {userInfo.level}</span>
              <span>{userInfo.currentXP}/{userInfo.xpToNextLevel} XP</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div 
                className="bg-white h-3 rounded-full transition-all"
                style={{ width: `${(userInfo.currentXP / userInfo.xpToNextLevel) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <Trophy className="text-blue-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-gray-900">{userInfo.totalXP}</p>
              <p className="text-xs text-gray-600">Points XP</p>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <CheckCircle className="text-green-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-gray-900">{userInfo.completedModules}/{userInfo.totalModules}</p>
              <p className="text-xs text-gray-600">Modules</p>
            </div>

            <div className="bg-orange-50 rounded-lg p-4">
              <Flame className="text-orange-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-gray-900">{userInfo.streak}</p>
              <p className="text-xs text-gray-600">Jours de série</p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <Clock className="text-purple-600 mb-2" size={24} />
              <p className="text-2xl font-bold text-gray-900">{userInfo.studyTime}m</p>
              <p className="text-xs text-gray-600">Cette semaine</p>
            </div>
          </div>

          {/* Progression globale */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <BarChart3 size={20} className="text-indigo-600" />
              Progression Globale
            </h3>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 h-4 rounded-full transition-all"
                style={{ width: `${(userInfo.completedModules / userInfo.totalModules) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 text-center">
              {Math.round((userInfo.completedModules / userInfo.totalModules) * 100)}% du parcours complété
            </p>
          </div>

          {/* Activité de la semaine */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar size={20} className="text-indigo-600" />
              Cette Semaine
            </h3>
            <div className="flex items-end justify-between gap-1 h-32">
              {weeklyStats.map((stat, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col items-center justify-end flex-1">
                    <div 
                      className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t transition-all"
                      style={{ height: `${(stat.minutes / maxMinutes) * 100}%`, minHeight: stat.minutes > 0 ? '10px' : '0' }}
                    />
                  </div>
                  <span className="text-xs text-gray-600">{stat.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progression par thème */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-3">Progression par Thème</h3>
            <div className="space-y-3">
              {categoryProgress.map((category, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{category.name}</span>
                    <span className="text-sm font-bold text-gray-900">{category.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`${category.color} h-2 rounded-full transition-all`}
                      style={{ width: `${category.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-3">Mes Badges</h3>
            <div className="grid grid-cols-3 gap-3">
              {badges.map((badge, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                    badge.earned ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 'bg-gray-200 grayscale opacity-50'
                  }`}>
                    {badge.icon}
                  </div>
                  <p className="text-xs text-center text-gray-600 leading-tight">{badge.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition border border-white/20"
              >
                <Menu className="text-white" size={24} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Mes Modules</h1>
                <p className="text-gray-300 text-sm">Choisissez un module pour commencer</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-orange-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-orange-400/30">
                <Flame className="text-orange-400" size={20} />
                <span className="font-bold text-orange-300">{userInfo.streak} jours</span>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <div>
                  <p className="text-xs text-gray-300">Niveau {userInfo.level}</p>
                  <p className="text-sm font-bold text-white">{userInfo.totalXP} XP</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {userInfo.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <div
                key={module.id}
                onClick={() => handleModuleClick(module)}
                className={`relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 
                  ${module.isUnlocked ? 'cursor-pointer hover:bg-white/15 hover:scale-105' : 'opacity-60'} 
                  transition-all duration-300 group`}
              >
                {/* Badge de statut */}
                <div className="absolute top-4 right-4">
                  {module.completed ? (
                    <div className="bg-green-500 text-white rounded-full p-2">
                      <CheckCircle size={20} />
                    </div>
                  ) : !module.isUnlocked ? (
                    <div className="bg-gray-500 text-white rounded-full p-2">
                      <Lock size={20} />
                    </div>
                  ) : module.progress > 0 ? (
                    <div className="bg-blue-500 text-white rounded-full px-3 py-1 text-xs font-bold">
                      {module.progress}%
                    </div>
                  ) : null}
                </div>

                {/* Icône du module */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${module.color} 
                  flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={32} />
                </div>

                {/* Contenu */}
                <h3 className="text-xl font-bold text-white mb-2">{module.title}</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{module.description}</p>

                {/* Badge de difficulté */}
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full border ${getDifficultyColor(module.difficulty)}`}>
                    {module.difficulty}
                  </span>
                </div>

                {/* Informations - Ajout Quiz et Exercices */}
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-300 mb-4">
                  <div className="flex items-center gap-1">
                    <BookOpen size={16} />
                    <span>{module.lessons} cours</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400" />
                    <span>{module.xp} XP</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Target size={16} />
                    <span>{module.quizzes} quiz</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Code size={16} />
                    <span>{module.exercises} exercices</span>
                  </div>
                </div>

                {/* Barre de progression */}
                {module.progress > 0 && (
                  <div className="mb-4">
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${module.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${module.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Bouton d'action */}
                <button
                  className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all
                    ${module.isUnlocked 
                      ? `bg-gradient-to-r ${module.color} text-white hover:shadow-lg` 
                      : 'bg-gray-600 text-gray-300 cursor-not-allowed'
                    }`}
                  disabled={!module.isUnlocked}
                >
                  {module.completed ? (
                    <>
                      <CheckCircle size={20} />
                      Revoir le module
                    </>
                  ) : module.progress > 0 ? (
                    <>
                      Continuer
                      <ChevronRight size={20} />
                    </>
                  ) : module.isUnlocked ? (
                    <>
                      Commencer
                      <ChevronRight size={20} />
                    </>
                  ) : (
                    <>
                      <Lock size={20} />
                      Verrouillé
                    </>
                  )}
                </button>

                {/* Message de déblocage */}
                {!module.isUnlocked && (
                  <p className="text-xs text-center text-gray-400 mt-2">
                    Complétez le module précédent
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Section encouragement */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center">
          <Trophy className="mx-auto text-yellow-300 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-white mb-2">Continuez votre progression !</h2>
          <p className="text-gray-200 mb-4">
            Vous avez complété {userInfo.completedModules} modules sur {modules.length}. 
            Plus que {modules.length - userInfo.completedModules} pour devenir un expert !
          </p>
          <div className="w-full max-w-md mx-auto bg-white/20 rounded-full h-4">
            <div
              className="bg-white h-4 rounded-full transition-all duration-1000"
              style={{ width: `${(userInfo.completedModules / modules.length) * 100}%` }}
            />
          </div>
          <p className="text-white font-bold mt-2">
            {Math.round((userInfo.completedModules / modules.length) * 100)}% du parcours
          </p>
        </div>
      </div>
    </div>
  );
}

export default ModulesPage;