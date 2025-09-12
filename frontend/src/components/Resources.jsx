import React, { useState, useEffect } from 'react';
import { Search, Download, Eye, Upload, Star, Clock, BookOpen, FileText, PenTool, Briefcase, FileCheck, PlayCircle } from 'lucide-react';

const Resources = ({ user }) => {
  // State for filters
  const [filters, setFilters] = useState({
    branch: user?.branch || 'SE',
    semester: user?.semester || 1,
    subject: '',
    category: '',
    search: '',
  });

  // State for data from the API
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for the upload modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    subject: '',
    category: 'notes',
    file: null,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  // Static data for UI elements
  const branches = [ { id: 'SE', name: 'Software Engineering' }, { id: 'COE', name: 'Computer Engineering' }, { id: 'IT', name: 'Information Technology' }, { id: 'ECE', name: 'Electronics & Communication' }, { id: 'ME', name: 'Mechanical Engineering' }, { id: 'CE', name: 'Civil Engineering' }, { id: 'EE', name: 'Electrical Engineering' }, { id: 'BT', name: 'Biotechnology' }];
  const categories = [ { id: 'books', name: 'Books', icon: BookOpen }, { id: 'notes', name: 'Notes', icon: FileText }, { id: 'assignments', name: 'Assignments', icon: PenTool }, { id: 'practicals', name: 'Practicals', icon: Briefcase }, { id: 'papers', name: 'Papers', icon: FileCheck }, { id: 'playlists', name: 'Playlists', icon: PlayCircle }];

  // Effect to fetch resources when filters change
  useEffect(() => {
    const fetchResources = async () => {
      setIsLoading(true);
      setError(null);
      const params = new URLSearchParams(filters);
      
      try {
        const response = await fetch(`http://localhost:5000/api/resources?${params.toString()}`);
        if (!response.ok) throw new Error('Failed to fetch resources');
        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, [filters]);

  // Effect to sync filters with the logged-in user
  useEffect(() => {
    if (user) {
      setFilters(prevFilters => ({
        ...prevFilters,
        branch: user.branch,
        semester: user.semester,
      }));
    }
  }, [user]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  const handleUploadInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'file') {
      setUploadData(prev => ({ ...prev, file: files[0] }));
    } else {
      setUploadData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadData.file) {
      setUploadError('Please select a file to upload.');
      return;
    }
    setIsUploading(true);
    setUploadError(null);

    const formData = new FormData();
    formData.append('title', uploadData.title);
    formData.append('subject', uploadData.subject);
    formData.append('category', uploadData.category);
    formData.append('branch', filters.branch);
    formData.append('semester', filters.semester);
    formData.append('file', uploadData.file);

    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:5000/api/resources', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Upload failed');
      }
      
      // Add the new resource to the top of the list and close the modal
      setResources(prev => [data, ...prev]);
      setShowUploadModal(false);
      setUploadData({ title: '', subject: '', category: 'notes', file: null });

    } catch (err) {
      setUploadError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex justify-between items-center">
             <h1 className="text-3xl font-bold text-gray-900">Academic Resources</h1>
             {user?.role === 'ADMIN' && (
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 hover:bg-green-600 transition-all"
                >
                  <Upload className="h-5 w-5" />
                  <span>Upload Resource</span>
                </button>
             )}
          </div>
          {/* Search and Filters can go here */}
        </div>

        {/* Resource Display */}
        {isLoading ? <p>Loading...</p> : error ? <p className="text-red-500">{error}</p> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.length > 0 ? resources.map(resource => (
              <div key={resource.id} className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.subject}</p>
                </div>
                <div className="flex space-x-3 mt-4">
                  <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600">
                    Download
                  </a>
                   <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center border border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-100">
                    Preview
                  </a>
                </div>
              </div>
            )) : <p className="col-span-3 text-center text-gray-500">No resources found.</p>}
          </div>
        )}
        
        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Upload New Resource</h3>
              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <input name="title" value={uploadData.title} onChange={handleUploadInputChange} placeholder="Title" required className="w-full p-3 border rounded-lg"/>
                <input name="subject" value={uploadData.subject} onChange={handleUploadInputChange} placeholder="Subject" required className="w-full p-3 border rounded-lg"/>
                <select name="category" value={uploadData.category} onChange={handleUploadInputChange} className="w-full p-3 border rounded-lg">
                  {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
                <input name="file" type="file" onChange={handleUploadInputChange} required className="w-full p-3 border rounded-lg"/>
                {uploadError && <p className="text-red-500 text-sm">{uploadError}</p>}
                <div className="flex space-x-3 pt-4">
                  <button type="submit" disabled={isUploading} className="flex-1 bg-blue-500 text-white py-3 rounded-lg disabled:bg-blue-300">
                    {isUploading ? 'Uploading...' : 'Upload'}
                  </button>
                  <button type="button" onClick={() => setShowUploadModal(false)} className="px-6 py-3 border rounded-lg">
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

export default Resources;

