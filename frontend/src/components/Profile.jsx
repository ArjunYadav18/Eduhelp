import React, { useState, useEffect } from 'react';
import { User, Edit } from 'lucide-react';

const Profile = ({ user, setUser }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  // This state holds the form data while editing
  const [editData, setEditData] = useState({
    name: user?.name || '',
    branch: user?.branch || 'SE',
    semester: user?.semester || 1,
  });

  // State for loading and error feedback
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  // State for user activity
  const [activity, setActivity] = useState([]);

  // This function syncs the modal's data with the current user state when it opens
  const openEditModal = () => {
    setEditData({
      name: user.name,
      branch: user.branch,
      semester: user.semester,
    });
    setSaveError(null); // Clear previous errors when opening the modal
    setShowEditModal(true);
  };

  // Fallback for when user data is not yet loaded
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading profile...</p>
      </div>
    );
  }

  // Fetch user activity
  useEffect(() => {
    if (!user) return;
    const fetchActivity = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/profile/activity`, {
        headers: { Authorization: token ? `Bearer ${token}` : '' },
      });
      if (res.ok) {
        const data = await res.json();
        setActivity(data.uploads || []);
      }
    };
    fetchActivity();
  }, [user]);

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveError(null);
    const token = localStorage.getItem('token');

    try {
      // Correct API endpoint
      const response = await fetch('http://localhost:5000/api/profile/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(editData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile');
      }

      // On success, update the global user state and close the modal
      setUser(data);
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setSaveError(error.message); // Display the error in the modal
    } finally {
      setIsSaving(false);
    }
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
              <div className="text-center md:text-left text-white flex-grow">
                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
                  <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
                    {user.branch} • Semester {user.semester}
                  </span>
                  {user.role === 'ADMIN' && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full text-sm font-semibold">
                      Administrator
                    </span>
                  )}
                </div>
              </div>
              <div className="md:ml-auto">
                <button
                  onClick={openEditModal}
                  className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500">
          <p>More profile details and activity will be shown here.</p>
        </div>

        {/* Recent Activity */}
        <div className="mt-6">
          <h4 className="font-semibold mb-2">Recent Activity</h4>
          {activity.length === 0 ? (
            <p>No recent activity.</p>
          ) : (
            activity.map((a) => (
              <div key={a.id} className="py-2 border-b">
                <div className="font-medium">{a.title}</div>
                <div className="text-sm text-gray-500">
                  {new Date(a.createdAt).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Edit Profile Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Edit Profile
              </h3>
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Branch
                  </label>
                  <select
                    value={editData.branch}
                    onChange={(e) =>
                      setEditData({ ...editData, branch: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  >
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Semester
                  </label>
                  <select
                    value={editData.semester}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        semester: parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  >
                    {[...Array(8)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Semester {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                {saveError && (
                  <div className="text-center text-red-600">{saveError}</div>
                )}

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                  >
                    {isSaving ? 'Saving...' : 'Save Changes'}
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

