import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, BookOpen, Trophy, LogIn, UserPlus, Facebook, Mail } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              Maîtrisez les
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600"> Algorithmes</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Apprenez, pratiquez et excellez dans l'art de la programmation avec notre plateforme interactive d'apprentissage d'algorithmes
            </p>
            
            {/* Login Options */}
            <div className="max-w-md mx-auto space-y-4">
              <button 
                onClick={() => navigate('/login')}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-xl transition duration-300 shadow-lg transform hover:scale-105"
              >
                <LogIn className="w-5 h-5" />
                <span>Se connecter</span>
              </button>
              
              <button 
                onClick={() => navigate('/register')}
                className="w-full flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-xl transition duration-300 border border-white/30"
              >
                <UserPlus className="w-5 h-5" />
                <span>Créer un compte</span>
              </button>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-transparent text-gray-400">Ou continuer avec</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-3 px-4 rounded-xl transition duration-300 border border-white/30">
                  <Facebook className="w-5 h-5" />
                  <span>Facebook</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-3 px-4 rounded-xl transition duration-300 border border-white/30">
                  <Mail className="w-5 h-5" />
                  <span>Google</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Pourquoi choisir AlgoLearn ?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition duration-300 transform hover:scale-105">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Cours Interactifs</h3>
              <p className="text-gray-300">
                Apprenez avec des cours structurés, des exemples pratiques et des visualisations animées des algorithmes
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition duration-300 transform hover:scale-105">
              <div className="bg-pink-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Exercices Pratiques</h3>
              <p className="text-gray-300">
                Mettez en pratique vos connaissances avec des exercices progressifs et des défis de codage
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition duration-300 transform hover:scale-105">
              <div className="bg-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Suivi de Progression</h3>
              <p className="text-gray-300">
                Suivez votre évolution, débloquez des badges et comparez-vous avec la communauté
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-purple-400 mb-2">500+</div>
              <div className="text-xl text-gray-300">Exercices</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-pink-400 mb-2">50k+</div>
              <div className="text-xl text-gray-300">Étudiants</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-indigo-400 mb-2">98%</div>
              <div className="text-xl text-gray-300">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à commencer votre voyage ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Rejoignez des milliers d'étudiants qui améliorent leurs compétences en algorithmes
          </p>
          <button 
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-12 rounded-xl transition duration-300 shadow-lg text-lg transform hover:scale-105"
          >
            Commencer gratuitement
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;