import { Link } from 'react-router-dom';

export default function UserList({ users, searchQuery, viewMode, onEdit, onDelete }) {
  
  // Filter list based on search input
  const filteredUsers = users.filter(user => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      (user.phone && user.phone.includes(query))
    );
  });

  if (filteredUsers.length === 0) {
    return (
      <div className="empty-state">
        <p>No users found matching your search criteria.</p>
      </div>
    );
  }

  // Render Table View
  if (viewMode === 'table') {
    return (
      <div className="table-responsive">
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Website</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td data-label="Name" style={{ fontWeight: '500' }}>
                  {user.name}
                </td>
                <td data-label="Email">{user.email}</td>
                <td data-label="Phone">{user.phone}</td>
                <td data-label="Website">{user.website || 'N/A'}</td>
                <td className="actions-cell">
                  <div className="user-actions">
                    <Link to={`/users/${user.id}`} className="btn btn-secondary btn-sm">
                      View
                    </Link>
                    <button onClick={() => onEdit(user)} className="btn btn-secondary btn-sm">
                      Edit
                    </button>
                    <button onClick={() => onDelete(user.id)} className="btn btn-danger btn-sm">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Render Grid/Card View
  return (
    <div className="user-grid">
      {filteredUsers.map(user => (
        <div key={user.id} className="user-card">
          <div className="user-card-header">
            <h3 className="user-card-name">{user.name}</h3>
            <span className="user-card-username">@{user.username || 'user'}</span>
          </div>
          
          <div className="user-card-body">
            <div className="user-card-row">
              <strong>Email:</strong> {user.email}
            </div>
            <div className="user-card-row">
              <strong>Phone:</strong> {user.phone}
            </div>
            <div className="user-card-row">
              <strong>Website:</strong> {user.website || 'N/A'}
            </div>
            <div className="user-card-row">
              <strong>Company:</strong> {user.company?.name || 'N/A'}
            </div>
          </div>

          <div className="user-card-footer">
            <Link to={`/users/${user.id}`} className="btn btn-secondary btn-sm" style={{ flexGrow: 1 }}>
              View
            </Link>
            <button onClick={() => onEdit(user)} className="btn btn-secondary btn-sm" style={{ flexGrow: 1 }}>
              Edit
            </button>
            <button onClick={() => onDelete(user.id)} className="btn btn-danger btn-sm" style={{ flexGrow: 1 }}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}