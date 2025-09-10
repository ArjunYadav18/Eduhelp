import React, { useState, useEffect } from 'react';
import { Search, Download, Eye, Upload, Star, Clock, BookOpen } from 'lucide-react'; // Simplified imports

const Resources = ({ user }) => {
  // State for filters
  const [selectedBranch, setSelectedBranch] = useState(user?.branch || 'SE');
  const [selectedSemester, setSelectedSemester] = useState(user?.semester || 1);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // State for data from the API
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Static data can remain for UI elements
  const branches = [
    { id: 'SE', name: 'Software Engineering' },
    { id: 'COE', name: 'Computer Engineering' },
    // ... add other branches
  ];
  
  // useEffect to fetch resources when filters change
  useEffect(() => {
    const fetchResources = async () => {
      setIsLoading(true);
      setError(null);

      // Build the query string based on the current filter state
      const params = new URLSearchParams();
      if (selectedBranch) params.append('branch', selectedBranch);
      if (selectedSemester) params.append('semester', selectedSemester);
      if (selectedSubject) params.append('subject', selectedSubject);
      if (selectedCategory) params.append('category', selectedCategory);
      if (searchTerm) params.append('search', searchTerm);
      
      try {
        const response = await fetch(`http://localhost:5000/api/resources?${params.toString()}`, {
          headers: {
            // If you have a token, you'd send it here
            // 'Authorization': `Bearer ${your_auth_token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch resources');
        }

        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResources();
  }, [selectedBranch, selectedSemester, selectedSubject, selectedCategory, searchTerm]); // Dependency array

  // Render logic
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Your header and filter dropdowns go here, they will now control the useEffect hook */}
        
        {/* ... your filter UI ... */}

        {/* Conditional rendering for loading, error, and data states */}
        {isLoading ? (
          <div className="text-center py-12">Loading...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">Error: {error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* We now map over 'resources' which comes from the API */}
            {resources.length > 0 ? (
              resources.map((resource) => (
                <div key={resource.id} className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold">{resource.title}</h3>
                  <p className="text-gray-600">{resource.subject}</p>
                  {/* ... rest of your resource card UI ... */}
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">No resources found</h3>
                <p className="text-gray-500">Try adjusting your search criteria or filters</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;