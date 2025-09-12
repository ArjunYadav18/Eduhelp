import React, { useEffect, useState } from 'react';
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Events = ({ user }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', description: '', location: '' });
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/events`);
      if (!res.ok) throw new Error('Failed to load events');
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Error loading events:', err);
      setError('Unable to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/api/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify(newEvent),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || 'Create failed');
      }
      await fetchEvents();
      setShowCreateModal(false);
      setNewEvent({ title: '', date: '', description: '', location: '' });
    } catch (err) {
      console.error('Create event failed:', err);
      alert('Create failed: ' + (err.message || err));
    } finally {
      setCreating(false);
    }
  };

  const isAdmin = React.useMemo(() => {
    return !!user && typeof user.role === 'string' && user.role.toUpperCase() === 'ADMIN';
  }, [user]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const ts = Date.parse(dateStr);
    if (isNaN(ts)) return '';
    return new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">Events</h2>
          <p className="text-sm text-gray-500">Stay updated with upcoming seminars, workshops and competitions.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => { fetchEvents(); }}
            className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-lg text-sm hover:shadow-md transition"
            title="Refresh"
          >
            Refresh
          </button>

          {isAdmin ? (
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:scale-[1.02] transform transition"
            >
              Create Event
            </button>
          ) : (
            <button
              disabled
              className="inline-flex items-center gap-2 bg-gray-100 text-gray-400 px-4 py-2 rounded-lg border border-gray-200"
              title="Admins only"
            >
              Create Event
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-gray-500">Loading events...</div>
      ) : error ? (
        <div className="py-10 text-center text-red-500">{error}</div>
      ) : events.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
          <div className="mb-4 text-lg font-medium">No events yet</div>
          <div className="text-sm">Check back later or create one if you are an admin.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(ev => (
            <article key={ev.id} className="bg-white rounded-xl shadow hover:shadow-2xl transition p-6 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{ev.title}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{ev.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">{formatDate(ev.date)}</div>
                  <div className="mt-2 inline-block bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 text-xs px-2 py-1 rounded">{ev.category || 'General'}</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-600 mt-auto">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-8l-4 2V6a2 2 0 012-2h2" /></svg>
                  <span>{ev.location || 'Online / TBA'}</span>
                </div>
                <a href={ev.registrationLink || '#'} className={`text-sm font-medium ${ev.registrationLink ? 'text-blue-600 hover:underline' : 'text-gray-400'}`} target="_blank" rel="noreferrer">
                  {ev.registrationLink ? 'Register' : 'Details'}
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleCreateEvent} className="bg-white rounded-lg p-6 w-full max-w-xl shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Create Event</h3>
              <button type="button" onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">Close</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                name="title"
                required
                placeholder="Title"
                value={newEvent.title}
                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <input
                name="date"
                type="date"
                required
                value={newEvent.date}
                onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={newEvent.description}
              onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
              className="w-full mt-3 p-3 border rounded h-28 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />

            <input
              name="location"
              placeholder="Location"
              value={newEvent.location}
              onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
              className="w-full mt-3 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
            />

            <div className="mt-4 flex items-center justify-end gap-3">
              <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 border rounded">Cancel</button>
              <button type="submit" disabled={creating} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded shadow">
                {creating ? 'Creating...' : 'Create Event'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Events;