import React, { useState } from 'react';
import { User, Download, History, Star, Settings, BookOpen, Calendar, Award, TrendingUp, FileText, Edit } from 'lucide-react';

const Profile = ({ user, setUser }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    branch: user?.branch || 'SE',
    semester: user?.semester || 1,
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="h-24 w-24 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700">Please sign in to view your profile</h3>
        </div>
      </div>
    );
  }

  const mockStats = {
    totalDownloads: 47,
    favoriteSubjects: ['Database Systems', 'Machine Learning', 'Web Technologies'],
    recentActivity: [
      { type: 'download', title: 'Complete Java Programming Guide', date: '2024-01-20', category: 'books' },
      { type: 'download', title: 'Data Structures Lecture Notes', date: '2024-01-19', category: 'notes' },
      { type: 'event', title: 'Registered for DTU TechHack 2024', date: '2024-01-18', category: 'hackathon' },
      { type: 'download', title: 'Database Design Assignment', date: '2024-01-17', category: 'assignments' },
    ],
    recommendations: [
      { title: 'Advanced Machine Learning Notes', subject: 'Machine Learning', rating: 4.8, category: 'notes' },
      { title: 'React Workshop Materials', subject: 'Web Technologies', rating: 4.9, category: 'workshops' },
      { title: 'System Design Fundamentals', subject: 'Software Engineering', rating: 4.7, category: 'books' },
    ],
    achievements: [
      { title: 'Active Learner', description: 'Downloaded 25+ resources', icon: BookOpen, color: 'from-blue-500 to-blue-600' },
      { title: 'Event Enthusiast', description: 'Registered for 5+ events', icon: Calendar, color: 'from-green-500 to-green-600' },
      { title: 'Top Contributor', description: 'Highly rated uploads', icon: Award, color: 'from-purple-500 to-purple-600' },
    ]
  };

  const branches = [
    { id: 'SE', name: 'Software Engineering' },
    { id: 'COE', name: 'Computer Engineering' },
    { id: 'IT', name: 'Information Technology' },
    { id: 'ECE', name: 'Electronics & Communication' },
    { id: 'ME', name: 'Mechanical Engineering' },
    { id: 'CE', name: 'Civil Engineering' },
    { id: 'EE', name: 'Electrical Engineering' },
    { id: 'BT', name: 'Biotechnology' },
  ];

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setUser({
      ...user,
      ...editData,
    });
    setShowEditModal(false);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'download': return Download;
      case 'event': return Calendar;
      default: return FileText;
    }
  };

  const getActivityColor = (category) => {
    switch (category) {
      case 'books': return 'from-blue-500 to-blue-600';
      case 'notes': return 'from-green-500 to-green-600';
      case 'assignments': return 'from-purple-500 to-purple-600';
      case 'hackathon': return 'from-red-500 to-red-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-12">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <div className="bg-white p-4 rounded-full">
                <User className="h-16 w-16 text-gray-600" />
              </div>
              <div className="text-center md:text-left text-white">
                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
                  <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
                    {user.branch} • Semester {user.semester}
                  </span>
                  {user.role === 'admin' && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full text-sm font-semibold">
                      Administrator
                    </span>
                  )}
                </div>
              </div>
              <div className="md:ml-auto">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="px-8 py-6 border-b border-gray-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{mockStats.totalDownloads}</div>
                <div className="text-sm text-gray-600">Total Downloads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{mockStats.favoriteSubjects.length}</div>
                <div className="text-sm text-gray-600">Favorite Subjects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{mockStats.achievements.length}</div>
                <div className="text-sm text-gray-600">Achievements</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">4.8</div>
                <div className="text-sm text-gray-600">Avg. Rating</div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="px-8 py-4">
            <div className="flex space-x-6">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'activity', label: 'Recent Activity', icon: History },
                { id: 'recommendations', label: 'For You', icon: Star },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-600'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Achievements */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Achievements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockStats.achievements.map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                          <div className={`p-3 rounded-full bg-gradient-to-r ${achievement.color}`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Favorite Subjects */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Favorite Subjects</h3>
                  <div className="flex flex-wrap gap-3">
                    {mockStats.favoriteSubjects.map((subject, index) => (
                      <span
                        key={index}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {mockStats.recentActivity.map((activity, index) => {
                    const Icon = getActivityIcon(activity.type);
                    const colorClass = getActivityColor(activity.category);
                    
                    return (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                        <div className={`p-2 rounded-full bg-gradient-to-r ${colorClass}`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{activity.title}</h4>
                          <p className="text-sm text-gray-600">{activity.date}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h3>
                <div className="space-y-6">
                  {mockStats.recommendations.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h4>
                          <p className="text-gray-600">{item.subject}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-gray-600">{item.rating}</span>
                        </div>
                      </div>
                      <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                        View Resource
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Week</span>
                  <span className="font-semibold text-gray-900">12 downloads</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Month</span>
                  <span className="font-semibold text-gray-900">47 downloads</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Most Active Day</span>
                  <span className="font-semibold text-gray-900">Monday</span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Learning Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Current Semester</span>
                    <span className="font-medium">75% complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Resources Explored</span>
                    <span className="font-medium">60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Edit Profile</h3>
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Branch</label>
                  <select
                    value={editData.branch}
                    onChange={(e) => setEditData({ ...editData, branch: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
                  <select
                    value={editData.semester}
                    onChange={(e) => setEditData({ ...editData, semester: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {[...Array(8)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Semester {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-4 rounded-lg font-semibold"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:border-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;