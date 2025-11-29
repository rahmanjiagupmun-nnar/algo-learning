// AdminDashboard.jsx - Version connectée au backend
import { useState, useEffect } from "react";
import { 
  Users, BookOpen, Trophy, TrendingUp, Plus, Edit, Trash2, Eye,
  BarChart3, Settings, FileText, HelpCircle, Award, Search, Filter,
  Download, Menu, X, Loader, AlertCircle
} from "lucide-react";
import { useAdminDashboard } from "../hooks/useAdminDashboard";
import { useModules } from "../hooks/useModules";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedModule, setSelectedModule] = useState(null);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'beginner',
    xp_points: 100,
    status: 'draft'
  });

  // Hooks pour charger les données
  const { data: dashboardData, loading: dashboardLoading, error: dashboardError } = useAdminDashboard();
  const { modules, loading: modulesLoading, createModule, updateModule, deleteModule } = useModules();
  const currentAdmin = dashboardData?.currentAdmin || { name: 'Admin' };

  const handleLogout = () => {
    localStorage.removeItem("token"); // ou autre méthode selon ton auth
    window.location.href = "/login";
  };


  const openAddModal = (type) => {
    setModalType(type);
    setShowAddModal(true);
    setFormData({
      title: '',
      description: '',
      difficulty: 'beginner',
      xp_points: 100,
      status: 'draft'
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitModule = async (e) => {
    e.preventDefault();
    const result = await createModule(formData);
    
    if (result.success) {
      setShowAddModal(false);
      alert('Module créé avec succès !');
    } else {
      alert(`Erreur: ${result.error}`);
    }
  };

    const handleViewModule = (module) => {
    setSelectedModule(module);
    setShowViewModal(true);
  };

  const handleEditModule = (module) => {
    setSelectedModule(module);
    setFormData({
      title: module.title,
      description: module.description,
      difficulty: module.difficulty,
      xp_points: module.xp_points,
      status: module.status
    });
    setShowEditModal(true);
  };

  const handleUpdateModule = async (e) => {
    e.preventDefault();
    const result = await updateModule(selectedModule.id, formData);
    
    if (result.success) {
      setShowEditModal(false);
      setSelectedModule(null);
      alert('Module modifié avec succès !');
    } else {
      alert(`Erreur: ${result.error}`);
    }
  };

  const handleDeleteModule = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce module ?')) {
      const result = await deleteModule(id);
      if (result.success) {
        alert('Module supprimé avec succès !');
      } else {
        alert(`Erreur: ${result.error}`);
      }
    }
  };

  const renderOverview = () => {
    if (dashboardLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <Loader className="animate-spin text-indigo-600" size={48} />
        </div>
      );
    }

    if (dashboardError) {
      return (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-center gap-3">
          <AlertCircle className="text-red-600" size={24} />
          <div>
            <h3 className="text-red-900 font-semibold">Erreur de chargement</h3>
            <p className="text-red-700 text-sm">{dashboardError}</p>
          </div>
        </div>
      );
    }

    const stats = dashboardData?.stats || {};

    return (
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="text-blue-600" size={24} />
              </div>
              <span className="text-sm text-green-600 font-semibold">+{stats.newUsersThisWeek || 0}</span>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Utilisateurs Totaux</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.totalUsers || 0}</p>
            <p className="text-xs text-gray-500 mt-2">{stats.activeUsers || 0} actifs</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <BookOpen className="text-green-600" size={24} />
              </div>
              <span className="text-sm text-blue-600 font-semibold">{stats.totalLessons || 0} leçons</span>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Modules</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.totalModules || 0}</p>
            <p className="text-xs text-gray-500 mt-2">{stats.totalQuizzes || 0} quiz total</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="text-purple-600" size={24} />
              </div>
              <span className="text-sm text-purple-600 font-semibold">↑ 5%</span>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Taux de Complétion</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.completionRate || 0}%</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${stats.completionRate || 0}%` }} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Trophy className="text-orange-600" size={24} />
              </div>
              <span className="text-sm text-green-600 font-semibold">↑ 3%</span>
            </div>
            <h3 className="text-gray-600 text-sm mb-1">Score Moyen</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.avgScore || 0}%</p>
            <p className="text-xs text-gray-500 mt-2">Sur tous les quiz</p>
          </div>
        </div>


       {/* Utilisateurs récents */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Utilisateurs Récents</h2>
              <button 
                onClick={() => setActiveTab('users')}
                className="text-indigo-600 text-sm font-semibold hover:text-indigo-700 flex items-center gap-1"
              >
                Voir plus
                <Eye size={16} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Utilisateur</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData?.recentUsers?.length > 0 ? (
                    dashboardData.recentUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </div>
                            <span className="font-medium text-gray-900 text-sm">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.status === 'Actif' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="py-8 text-center text-gray-500">
                        Aucun utilisateur récent
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Admins récents */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Admins Récents</h2>
              <button 
                onClick={() => setActiveTab('admins')}
                className="text-indigo-600 text-sm font-semibold hover:text-indigo-700 flex items-center gap-1"
              >
                Voir plus
                <Eye size={16} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Admin</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData?.recentAdmins?.length > 0 ? (
                    dashboardData.recentAdmins.map((admin) => (
                      <tr key={admin.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {admin.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 text-sm">{admin.name}</div>
                              <div className="text-xs text-gray-500">{admin.role || 'Admin'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">{admin.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            admin.status === 'Actif' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {admin.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="py-8 text-center text-gray-500">
                        Aucun admin récent
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
      </div>
    );
  };

  const renderModules = () => {
    if (modulesLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <Loader className="animate-spin text-indigo-600" size={48} />
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Modules</h2>
          <button 
            onClick={() => openAddModal('module')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <Plus size={20} />
            Nouveau Module
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un module..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={20} />
              Filtrer
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Module</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Leçons</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Étudiants</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Complétion</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {modules.map((module) => (
                  <tr key={module.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="font-medium text-gray-900">{module.title}</div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">{module.total_lessons || 0} leçons</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{module.total_students || 0} étudiants</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-indigo-600 h-2 rounded-full" 
                            style={{ width: `${module.completion_rate || 0}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{module.completion_rate || 0}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        module.status === 'published' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {module.status === 'published' ? 'Publié' : 'Brouillon'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleViewModule(module)}
                          className="p-2 hover:bg-blue-50 rounded-lg transition" 
                          title="Voir"
                        >
                          <Eye size={18} className="text-blue-600" />
                        </button>
                        <button 
                          onClick={() => handleEditModule(module)}
                          className="p-2 hover:bg-green-50 rounded-lg transition" 
                          title="Modifier"
                        >
                          <Edit size={18} className="text-green-600" />
                        </button>
                        <button 
                          onClick={() => handleDeleteModule(module.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition" 
                          title="Supprimer"
                        >
                          <Trash2 size={18} className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'modules':
        return renderModules();
      case 'lessons':
        return <div className="text-center py-12 text-gray-600">Section Leçons (à implémenter)</div>;
      case 'quizzes':
        return <div className="text-center py-12 text-gray-600">Section Quiz (à implémenter)</div>;
      case 'exercises':
        return <div className="text-center py-12 text-gray-600">Section Exercices (à implémenter)</div>;
      case 'rapports':
        return <div className="text-center py-12 text-gray-600">Section Rapports (à implémenter)</div>;
      case 'users':
        return <div className="text-center py-12 text-gray-600">Section Utilisateurs (à implémenter)</div>;
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Admin Panel</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-700 rounded-lg">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'overview', icon: BarChart3, label: 'Vue d\'ensemble' },
            { id: 'modules', icon: BookOpen, label: 'Modules' },
            { id: 'lessons', icon: FileText, label: 'Leçons' },
            { id: 'quizzes', icon: HelpCircle, label: 'Quiz' },
            { id: 'exercises', icon: Award, label: 'Exercices' },
            { id: 'rapports', icon: FileText, label: 'Rapports' },
            { id: 'users', icon: Users, label: 'Utilisateurs' },
            { id: 'settings', icon: Settings, label: 'Paramètres' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  activeTab === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
      {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {activeTab === 'overview' ? 'Vue d\'ensemble' :
            activeTab === 'modules' ? 'Modules' :
            activeTab === 'lessons' ? 'Leçons' :
            activeTab === 'quizzes' ? 'Quiz' :
            activeTab === 'exercises' ? 'Exercices' :
            activeTab === 'users' ? 'Utilisateurs' :
            'Paramètres'}
          </h2>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Download size={20} className="text-gray-600" />
            </button>

            {/* Avatar cliquable */}
            <div className="relative">
              <div
                onClick={() => setShowAdminModal(prev => !prev)}
                className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold cursor-pointer"
              >
                {dashboardData?.currentAdmin?.name?.[0]?.toUpperCase() || 'A'}
              </div>

              {/* Modal */}
              {showAdminModal && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50 p-4">
                  <p className="font-medium text-gray-900">{dashboardData.currentAdmin.name}</p>
                  <p className="text-gray-500 text-sm">{dashboardData.currentAdmin.email}</p>
                  <button
                    onClick={handleLogout}
                    className="mt-4 w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                  >
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8">
          {renderContent()}
        </div>
      </div>

      {/* Modal Ajout Module */}
      {showAddModal && modalType === 'module' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Nouveau Module</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitModule} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Titre</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Ex: Introduction aux Algorithmes"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Description du module..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Difficulté</label>
                  <select 
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="beginner">Débutant</option>
                    <option value="intermediate">Intermédiaire</option>
                    <option value="advanced">Avancé</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Points XP</label>
                  <input
                    type="number"
                    name="xp_points"
                    value={formData.xp_points}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Statut</label>
                <select 
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Créer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


       {/* Modal Modification Module */}
      {showEditModal && selectedModule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Modifier le Module</h3>
              <button 
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedModule(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdateModule} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Titre</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Difficulté</label>
                  <select 
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="beginner">Débutant</option>
                    <option value="intermediate">Intermédiaire</option>
                    <option value="advanced">Avancé</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Points XP</label>
                  <input
                    type="number"
                    name="xp_points"
                    value={formData.xp_points}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Statut</label>
                <select 
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedModule(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Modifier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

       {/* Modal Voir Module */}
      {showViewModal && selectedModule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Détails du Module</h3>
              <button 
                onClick={() => {
                  setShowViewModal(false);
                  setSelectedModule(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-500 mb-1">Titre</h4>
                <p className="text-lg font-medium text-gray-900">{selectedModule.title}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-500 mb-1">Description</h4>
                <p className="text-gray-700">{selectedModule.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Difficulté</h4>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedModule.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                    selectedModule.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {selectedModule.difficulty === 'beginner' ? 'Débutant' :
                     selectedModule.difficulty === 'intermediate' ? 'Intermédiaire' :
                     'Avancé'}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Points XP</h4>
                  <p className="text-lg font-medium text-gray-900">{selectedModule.xp_points} XP</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Statut</h4>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedModule.status === 'published' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {selectedModule.status === 'published' ? 'Publié' : 'Brouillon'}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Nombre de leçons</h4>
                  <p className="text-lg font-medium text-gray-900">{selectedModule.total_lessons || 0}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Étudiants inscrits</h4>
                  <p className="text-lg font-medium text-gray-900">{selectedModule.total_students || 0}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Taux de complétion</h4>
                  <p className="text-lg font-medium text-gray-900">{selectedModule.completion_rate || 0}%</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    handleEditModule(selectedModule);
                  }}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
                >
                  <Edit size={18} />
                  Modifier
                </button>
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    setSelectedModule(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;