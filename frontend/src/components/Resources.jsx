import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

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
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for the upload modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    subject: '',
    category: 'notes',
    branch: user?.branch || 'SE',
    semester: user?.semester || 1,
    file: null,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  const fetchResources = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        branch: filters.branch || '',
        semester: filters.semester ? String(filters.semester) : '',
        subject: filters.subject || '',
        category: filters.category || '',
        search: filters.search || '',
      });
      const url = `${API_BASE}/api/resources${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status} — ${text}`);
      }
      const data = await res.json();
      setResources(data);
    } catch (err) {
      console.error('Failed to fetch resources', err);
      setError('Failed to fetch resources');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  // Sync filters when user changes / on mount
  useEffect(() => {
    if (user) {
      setFilters((prev) => ({
        ...prev,
        branch: user.branch || prev.branch,
        semester: user.semester || prev.semester,
      }));
      setUploadData((prev) => ({
        ...prev,
        branch: user.branch || prev.branch,
        semester: user.semester || prev.semester,
      }));
    }
  }, [user]);

  // Upload handlers
  const handleUploadChange = (e) => {
    const { name, value } = e.target;
    setUploadData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setUploadData((prev) => ({ ...prev, file }));
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    setUploadError(null);

    try {
      if (!uploadData.title || !uploadData.subject || !uploadData.file) {
        throw new Error('Please provide title, subject and a file.');
      }

      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('title', uploadData.title);
      formData.append('subject', uploadData.subject);
      formData.append('category', uploadData.category);
      formData.append('branch', uploadData.branch);
      formData.append('semester', String(uploadData.semester));
      formData.append('file', uploadData.file);

      const res = await fetch(`${API_BASE}/api/resources`, {
        method: 'POST',
        headers: {
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: formData,
      });

      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch { data = text; }

      if (!res.ok) {
        throw new Error(`Upload failed: ${res.status} ${JSON.stringify(data)}`);
      }

      // refresh resources and close modal
      await fetchResources();
      setShowUploadModal(false);
      setUploadData({
        title: '',
        subject: '',
        category: 'notes',
        branch: user?.branch || 'SE',
        semester: user?.semester || 1,
        file: null,
      });
    } catch (err) {
      console.error('Upload error:', err);
      setUploadError(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const getDownloadFilename = (resource) => {
    if (resource.originalFilename) return resource.originalFilename;
    try {
      const path = new URL(resource.fileUrl).pathname;
      const last = path.split('/').pop() || '';
      const ext = last.includes('.') ? '.' + last.split('.').pop().split(/\#|\?/)[0] : '';
      return `${resource.title}${ext || '.pdf'}`;
    } catch {
      return `${resource.title}.pdf`;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Academic Resources</h2>
        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          Upload Resource
        </button>
      </div>

      {/* Filters UI can be added/left as-is */}
      {isLoading ? <p>Loading resources...</p> : error ? <p>{error}</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map(resource => (
            <div key={resource.id} className="bg-white p-6 rounded-lg shadow flex flex-col">
              <div className="flex-grow">
                <h3 className="font-bold text-lg mb-1">{resource.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{resource.subject}</p>
              </div>
              <div className="flex space-x-2 mt-auto">
                <a
                  href={resource.fileUrl}
                  download={getDownloadFilename(resource)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Download
                </a>
                <a
                  href={resource.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Preview
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleUploadSubmit} className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Upload Resource</h3>

            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              name="title"
              value={uploadData.title}
              onChange={handleUploadChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <label className="block text-sm font-medium text-gray-700">Subject</label>
            <input
              name="subject"
              value={uploadData.subject}
              onChange={handleUploadChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select name="category" value={uploadData.category} onChange={handleUploadChange} className="w-full mb-3 p-2 border rounded">
              <option value="notes">Notes</option>
              <option value="assignments">Assignments</option>
              <option value="projects">Projects</option>
            </select>

            <label className="block text-sm font-medium text-gray-700">Branch</label>
            <input name="branch" value={uploadData.branch} onChange={handleUploadChange} className="w-full mb-3 p-2 border rounded" />

            <label className="block text-sm font-medium text-gray-700">Semester</label>
            <input name="semester" type="number" value={uploadData.semester} onChange={handleUploadChange} className="w-full mb-3 p-2 border rounded" />

            <label className="block text-sm font-medium text-gray-700">File</label>
            <input type="file" onChange={handleFileChange} className="w-full mb-4" />

            {uploadError && <p className="text-red-600 mb-2">{uploadError}</p>}

            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setShowUploadModal(false)} className="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" disabled={isUploading} className="px-4 py-2 bg-blue-600 text-white rounded">
                {isUploading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Resources;

