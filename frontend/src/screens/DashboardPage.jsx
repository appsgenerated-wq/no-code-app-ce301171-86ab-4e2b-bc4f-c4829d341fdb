import React, { useEffect, useState } from 'react';
import config from '../constants.js';

/**
 * The main dashboard screen after a user logs in.
 * @param {{ 
 *   user: object, 
 *   monkeys: object[], 
 *   onLogout: () => void, 
 *   onLoadMonkeys: () => void, 
 *   onCreateMonkey: (data: object) => void 
 * }} props - Component props.
 */
const DashboardPage = ({ user, monkeys, onLogout, onLoadMonkeys, onCreateMonkey }) => {
  const [newMonkey, setNewMonkey] = useState({ name: '', species: 'Macaque', dateOfBirth: '' });

  useEffect(() => {
    if (user) {
      onLoadMonkeys();
    }
  }, [user, onLoadMonkeys]);

  const handleCreateMonkey = async (e) => {
    e.preventDefault();
    if (!newMonkey.name || !newMonkey.dateOfBirth) {
        alert('Please fill in all fields.');
        return;
    }
    await onCreateMonkey(newMonkey);
    setNewMonkey({ name: '', species: 'Macaque', dateOfBirth: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <header className="flex justify-between items-center mb-10 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              MonkeyTracker Dashboard
            </h1>
            <p className="text-gray-600">Welcome, {user?.name}! ({user?.role})</p>
          </div>
          <div className="flex items-center space-x-3">
            <a 
              href={`${config.BACKEND_URL}/admin`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-700 transition-colors duration-200"
            >
              Admin
            </a>
            <button 
              onClick={onLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-700 transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create New Monkey Form */}
          <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Monkey</h2>
            <form onSubmit={handleCreateMonkey} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="e.g., Koko"
                  value={newMonkey.name}
                  onChange={(e) => setNewMonkey({...newMonkey, name: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="species" className="block text-sm font-medium text-gray-700">Species</label>
                 <select
                    id="species"
                    value={newMonkey.species}
                    onChange={(e) => setNewMonkey({...newMonkey, species: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                    <option>Chimpanzee</option>
                    <option>Gorilla</option>
                    <option>Orangutan</option>
                    <option>Gibbon</option>
                    <option>Macaque</option>
                    <option>Baboon</option>
                </select>
              </div>
              <div>
                <label htmlFor="dob" className="block text-sm font-medium text-gray-700">Date of Birth</label>
                <input
                  id="dob"
                  type="date"
                  value={newMonkey.dateOfBirth}
                  onChange={(e) => setNewMonkey({...newMonkey, dateOfBirth: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200">
                Add Monkey
              </button>
            </form>
          </div>

          {/* Monkeys List */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Monkeys Directory</h2>
            {monkeys.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No monkeys have been added yet. Add one using the form.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {monkeys.map(monkey => (
                  <div key={monkey.id} className="border border-gray-200 rounded-lg p-4 space-y-2 hover:shadow-lg transition-shadow duration-200">
                    <h3 className="font-bold text-lg text-gray-900">{monkey.name}</h3>
                    <p className="text-gray-600 text-sm"><strong>Species:</strong> {monkey.species}</p>
                    <p className="text-gray-600 text-sm"><strong>Born:</strong> {new Date(monkey.dateOfBirth).toLocaleDateString()}</p>
                    <p className="text-xs text-gray-500 pt-2 border-t border-gray-100 mt-2">Tracked by: {monkey.researcher?.name || 'N/A'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
