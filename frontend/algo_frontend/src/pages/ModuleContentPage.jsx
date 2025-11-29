import { useState } from "react";
import { 
  BookOpen, 
  Target, 
  Code, 
  CheckCircle, 
  Circle,
  Lock,
  ChevronLeft,
  ChevronRight,
  Play,
  Award,
  Clock,
  Star,
  FileText,
  Video,
  MessageSquare
} from "lucide-react";

function ModuleContentPage() {
  const [activeTab, setActiveTab] = useState('cours');
  const [selectedItem, setSelectedItem] = useState(null);
  const [expandedSection, setExpandedSection] = useState('cours');

  // Données du module (à récupérer via API)
  const moduleData = {
    id: 3,
    title: "Structures Conditionnelles",
    description: "Apprenez à prendre des décisions dans vos algorithmes",
    difficulty: "Débutant",
    xp: 350,
    progress: 65,
    completed: false,
    totalItems: 18,
    completedItems: 12,
  };

  // Cours du module
  const cours = [
    { 
      id: 1, 
      title: "Introduction aux conditions", 
      duration: "15 min",
      completed: true,
      type: "video",
      description: "Découvrez pourquoi les conditions sont essentielles en programmation"
    },
    { 
      id: 2, 
      title: "La structure If / Else", 
      duration: "20 min",
      completed: true,
      type: "text",
      description: "Apprenez à utiliser la structure conditionnelle de base"
    },
    { 
      id: 3, 
      title: "Les conditions multiples (Else If)", 
      duration: "18 min",
      completed: true,
      type: "text",
      description: "Gérez plusieurs conditions dans vos algorithmes"
    },
    { 
      id: 4, 
      title: "La structure Switch / Case", 
      duration: "22 min",
      completed: false,
      type: "video",
      description: "Une alternative élégante pour les conditions multiples"
    },
    { 
      id: 5, 
      title: "Opérateurs logiques (ET, OU, NON)", 
      duration: "25 min",
      completed: false,
      type: "text",
      description: "Combinez plusieurs conditions avec les opérateurs logiques"
    },
    { 
      id: 6, 
      title: "Conditions imbriquées", 
      duration: "20 min",
      completed: false,
      type: "text",
      description: "Créez des structures conditionnelles complexes"
    },
    { 
      id: 7, 
      title: "Bonnes pratiques et pièges à éviter", 
      duration: "15 min",
      completed: false,
      type: "text",
      description: "Conseils pour écrire des conditions propres et efficaces"
    },
  ];

  // Quiz du module
  const quizzes = [
    { 
      id: 1, 
      title: "Quiz : Introduction aux conditions", 
      questions: 5,
      duration: "5 min",
      completed: true,
      score: 100,
      unlocked: true
    },
    { 
      id: 2, 
      title: "Quiz : If / Else et Else If", 
      questions: 8,
      duration: "8 min",
      completed: true,
      score: 87,
      unlocked: true
    },
    { 
      id: 3, 
      title: "Quiz : Switch / Case", 
      questions: 6,
      duration: "6 min",
      completed: false,
      score: null,
      unlocked: false
    },
    { 
      id: 4, 
      title: "Quiz : Opérateurs logiques", 
      questions: 10,
      duration: "10 min",
      completed: false,
      score: null,
      unlocked: false
    },
    { 
      id: 5, 
      title: "Quiz Final du Module", 
      questions: 15,
      duration: "15 min",
      completed: false,
      score: null,
      unlocked: false
    },
  ];

  // Exercices du module
  const exercises = [
    { 
      id: 1, 
      title: "Vérifier si un nombre est pair ou impair", 
      difficulty: "Facile",
      xp: 20,
      completed: true,
      unlocked: true
    },
    { 
      id: 2, 
      title: "Déterminer le plus grand de trois nombres", 
      difficulty: "Facile",
      xp: 25,
      completed: true,
      unlocked: true
    },
    { 
      id: 3, 
      title: "Calculer la mention d'un étudiant", 
      difficulty: "Moyen",
      xp: 30,
      completed: true,
      unlocked: true
    },
    { 
      id: 4, 
      title: "Vérifier si une année est bissextile", 
      difficulty: "Moyen",
      xp: 35,
      completed: false,
      unlocked: true
    },
    { 
      id: 5, 
      title: "Créer un calculateur d'IMC avec conditions", 
      difficulty: "Moyen",
      xp: 40,
      completed: false,
      unlocked: false
    },
    { 
      id: 6, 
      title: "Système de recommandation simple", 
      difficulty: "Difficile",
      xp: 50,
      completed: false,
      unlocked: false
    },
  ];

  const handleBack = () => {
    console.log("Retour à la liste des modules");
    // window.history.back() ou navigate('/modules')
  };

  const handleItemClick = (item, type) => {
    if ((type === 'quiz' || type === 'exercise') && !item.unlocked) {
      return;
    }
    setSelectedItem({ ...item, type });
    console.log(`Ouvrir ${type}:`, item.title);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Facile":
        return "bg-green-100 text-green-700 border-green-300";
      case "Moyen":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Difficile":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header avec breadcrumb */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-300 hover:text-white mb-4 transition"
          >
            <ChevronLeft size={20} />
            <span>Retour aux modules</span>
          </button>

          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{moduleData.title}</h1>
                <span className="bg-green-100 text-green-700 border border-green-300 px-3 py-1 rounded-full text-sm font-semibold">
                  {moduleData.difficulty}
                </span>
              </div>
              <p className="text-gray-300 mb-4">{moduleData.description}</p>
              
              <div className="flex items-center gap-6 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <BookOpen size={18} />
                  <span>{cours.length} cours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target size={18} />
                  <span>{quizzes.length} quiz</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code size={18} />
                  <span>{exercises.length} exercices</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
                  <span>{moduleData.xp} XP</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 min-w-[200px]">
              <div className="text-center mb-2">
                <p className="text-4xl font-bold text-white">{moduleData.progress}%</p>
                <p className="text-sm text-gray-300">Progression</p>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 mb-2">
                <div 
                  className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all"
                  style={{ width: `${moduleData.progress}%` }}
                />
              </div>
              <p className="text-xs text-center text-gray-300">
                {moduleData.completedItems}/{moduleData.totalItems} éléments complétés
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Liste des contenus */}
          <div className="lg:col-span-1 space-y-4">
            {/* Section Cours */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden">
              <button
                onClick={() => setExpandedSection(expandedSection === 'cours' ? null : 'cours')}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-3">
                  <BookOpen size={24} className="text-blue-400" />
                  <div className="text-left">
                    <h3 className="font-bold">Cours</h3>
                    <p className="text-xs text-gray-300">{cours.filter(c => c.completed).length}/{cours.length} complétés</p>
                  </div>
                </div>
                <ChevronRight 
                  size={20} 
                  className={`transition-transform ${expandedSection === 'cours' ? 'rotate-90' : ''}`}
                />
              </button>

              {expandedSection === 'cours' && (
                <div className="border-t border-white/20">
                  {cours.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item, 'cours')}
                      className="w-full p-4 flex items-start gap-3 hover:bg-white/5 transition border-b border-white/10 last:border-0 text-left"
                    >
                      <div className="flex-shrink-0 mt-1">
                        {item.completed ? (
                          <CheckCircle size={20} className="text-green-400" />
                        ) : (
                          <Circle size={20} className="text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                            Cours {idx + 1}
                          </span>
                          {item.type === 'video' && <Video size={14} className="text-gray-400" />}
                          {item.type === 'text' && <FileText size={14} className="text-gray-400" />}
                        </div>
                        <p className="text-sm font-medium text-white mb-1">{item.title}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <Clock size={12} />
                          <span>{item.duration}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Section Quiz */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden">
              <button
                onClick={() => setExpandedSection(expandedSection === 'quiz' ? null : 'quiz')}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-3">
                  <Target size={24} className="text-green-400" />
                  <div className="text-left">
                    <h3 className="font-bold">Quiz</h3>
                    <p className="text-xs text-gray-300">{quizzes.filter(q => q.completed).length}/{quizzes.length} réussis</p>
                  </div>
                </div>
                <ChevronRight 
                  size={20} 
                  className={`transition-transform ${expandedSection === 'quiz' ? 'rotate-90' : ''}`}
                />
              </button>

              {expandedSection === 'quiz' && (
                <div className="border-t border-white/20">
                  {quizzes.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item, 'quiz')}
                      disabled={!item.unlocked}
                      className={`w-full p-4 flex items-start gap-3 hover:bg-white/5 transition border-b border-white/10 last:border-0 text-left
                        ${!item.unlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="flex-shrink-0 mt-1">
                        {item.completed ? (
                          <CheckCircle size={20} className="text-green-400" />
                        ) : item.unlocked ? (
                          <Circle size={20} className="text-gray-400" />
                        ) : (
                          <Lock size={20} className="text-gray-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">
                            Quiz {idx + 1}
                          </span>
                          {item.completed && (
                            <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">
                              {item.score}%
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-white mb-1">{item.title}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <div className="flex items-center gap-1">
                            <MessageSquare size={12} />
                            <span>{item.questions} questions</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={12} />
                            <span>{item.duration}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Section Exercices */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden">
              <button
                onClick={() => setExpandedSection(expandedSection === 'exercises' ? null : 'exercises')}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-3">
                  <Code size={24} className="text-purple-400" />
                  <div className="text-left">
                    <h3 className="font-bold">Exercices</h3>
                    <p className="text-xs text-gray-300">{exercises.filter(e => e.completed).length}/{exercises.length} réussis</p>
                  </div>
                </div>
                <ChevronRight 
                  size={20} 
                  className={`transition-transform ${expandedSection === 'exercises' ? 'rotate-90' : ''}`}
                />
              </button>

              {expandedSection === 'exercises' && (
                <div className="border-t border-white/20">
                  {exercises.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item, 'exercise')}
                      disabled={!item.unlocked}
                      className={`w-full p-4 flex items-start gap-3 hover:bg-white/5 transition border-b border-white/10 last:border-0 text-left
                        ${!item.unlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="flex-shrink-0 mt-1">
                        {item.completed ? (
                          <CheckCircle size={20} className="text-green-400" />
                        ) : item.unlocked ? (
                          <Circle size={20} className="text-gray-400" />
                        ) : (
                          <Lock size={20} className="text-gray-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                            Exercice {idx + 1}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded border ${getDifficultyColor(item.difficulty)}`}>
                            {item.difficulty}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-white mb-1">{item.title}</p>
                        <div className="flex items-center gap-1 text-xs text-yellow-400">
                          <Star size={12} className="fill-yellow-400" />
                          <span>{item.xp} XP</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {selectedItem ? (
              <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    {selectedItem.type === 'cours' && <BookOpen size={28} className="text-blue-400" />}
                    {selectedItem.type === 'quiz' && <Target size={28} className="text-green-400" />}
                    {selectedItem.type === 'exercise' && <Code size={28} className="text-purple-400" />}
                    <h2 className="text-2xl font-bold text-white">{selectedItem.title}</h2>
                  </div>
                  {selectedItem.description && (
                    <p className="text-gray-300">{selectedItem.description}</p>
                  )}
                </div>

                <div className="bg-white/5 rounded-lg p-8 text-center">
                  <div className="text-6xl mb-4">
                    {selectedItem.type === 'cours' && '📚'}
                    {selectedItem.type === 'quiz' && '❓'}
                    {selectedItem.type === 'exercise' && '💻'}
                  </div>
                  <p className="text-gray-300 mb-6">
                    Le contenu {selectedItem.type === 'cours' ? 'du cours' : selectedItem.type === 'quiz' ? 'du quiz' : "de l'exercice"} sera affiché ici
                  </p>
                  <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center gap-2 mx-auto">
                    <Play size={20} />
                    Commencer
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-12 text-center">
                <Award size={64} className="mx-auto text-purple-400 mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Bienvenue dans le module</h2>
                <p className="text-gray-300 mb-6">
                  Sélectionnez un cours, un quiz ou un exercice dans le menu de gauche pour commencer
                </p>
                <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <div className="bg-blue-500/10 rounded-lg p-4">
                    <BookOpen size={32} className="mx-auto text-blue-400 mb-2" />
                    <p className="text-sm text-white font-semibold">{cours.length} Cours</p>
                    <p className="text-xs text-gray-400">Apprenez les concepts</p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4">
                    <Target size={32} className="mx-auto text-green-400 mb-2" />
                    <p className="text-sm text-white font-semibold">{quizzes.length} Quiz</p>
                    <p className="text-xs text-gray-400">Testez vos connaissances</p>
                  </div>
                  <div className="bg-purple-500/10 rounded-lg p-4">
                    <Code size={32} className="mx-auto text-purple-400 mb-2" />
                    <p className="text-sm text-white font-semibold">{exercises.length} Exercices</p>
                    <p className="text-xs text-gray-400">Pratiquez</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModuleContentPage;