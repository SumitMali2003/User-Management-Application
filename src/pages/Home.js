import { useState, useEffect } from 'react';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  
  // Form modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Status message state (for success/error alerts)
  const [alert, setAlert] = useState({ text: '', type: '' });

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch users');
      
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      showAlert(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Helper to show temporary status messages
  const showAlert = (text, type = 'success') => {
    setAlert({ text, type });
    setTimeout(() => {
      setAlert({ text: '', type: '' });
    }, 4000);
  };

  // POST request to simulate user creation
  const handleCreateUser = async (newUserData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUserData),
      });

      if (!response.ok) throw new Error('Failed to create user');
      
      const createdUser = await response.json();
      
      // JSONPlaceholder always returns id: 11 for new posts.
      // We overwrite it with a unique local ID to support multiple additions.
      const localId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
      
      setUsers([...users, { ...createdUser, id: localId }]);
      setIsFormOpen(false);
      showAlert(`User "${createdUser.name}" created successfully.`);
    } catch (err) {
      showAlert(err.message, 'error');
    }
  };

  // PUT request to simulate user update
  const handleUpdateUser = async (updatedUserData) => {
    try {
      // Simulate PUT request
      // (Note: PUT works fine on JSONPlaceholder for IDs <= 10, but fails for simulated local IDs > 10)
      if (updatedUserData.id <= 10) {
        const response = await fetch(`${API_URL}/${updatedUserData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedUserData),
        });
        if (!response.ok) throw new Error('Failed to update user');
      }

      setUsers(users.map(user => user.id === updatedUserData.id ? updatedUserData : user));
      setEditingUser(null);
      setIsFormOpen(false);
      showAlert(`User "${updatedUserData.name}" updated successfully.`);
    } catch (err) {
      showAlert(err.message, 'error');
    }
  };

  // DELETE request to simulate user removal
  const handleDeleteUser = async (id) => {
    const userToDelete = users.find(user => user.id === id);
    if (!userToDelete) return;

    // Use standard window.confirm for a natural, browser-native deletion check
    if (!window.confirm(`Are you sure you want to delete ${userToDelete.name}?`)) {
      return;
    }

    try {
      if (id <= 10) {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete user');
      }

      setUsers(users.filter(user => user.id !== id));
      showAlert(`User "${userToDelete.name}" deleted successfully.`);
    } catch (err) {
      showAlert(err.message, 'error');
    }
  };

  const openAddForm = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const openEditForm = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>User Directory</h1>
        <button className="btn btn-primary" onClick={openAddForm}>
          Add User
        </button>
      </div>

      {/* Alert Banner */}
      {alert.text && (
        <div className={`alert alert-${alert.type}`}>
          {alert.text}
        </div>
      )}

      {/* Search and List Toggle Controls */}
      <div className="controls-bar">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="toggle-group">
          <button
            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            Table
          </button>
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading user records...</div>
      ) : (
        <UserList
          users={users}
          searchQuery={searchQuery}
          viewMode={viewMode}
          onEdit={openEditForm}
          onDelete={handleDeleteUser}
        />
      )}

      {/* Form Modal Backdrop */}
      {isFormOpen && (
        <div className="modal-backdrop" onClick={() => setIsFormOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">
              {editingUser ? 'Edit User Details' : 'Create New User'}
            </h2>
            <UserForm
              editingUser={editingUser}
              onSubmit={editingUser ? handleUpdateUser : handleCreateUser}
              onClose={() => setIsFormOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}