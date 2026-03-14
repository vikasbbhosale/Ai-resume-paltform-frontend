// UserTable Component - Displays users in admin dashboard
import React from 'react';
import './UserTable.css';

const UserTable = ({ users, onToggleBlock, onDelete }) => {
  if (!users || users.length === 0) {
    return <div className="user-table-empty">No users found</div>;
  }

  return (
    <div className="user-table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subscription</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className={user.isBlocked ? 'blocked' : ''}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span className={`subscription-badge ${user.subscription.toLowerCase()}`}>
                  {user.subscription}
                </span>
              </td>
              <td>
                <span className={`status-badge ${user.isBlocked ? 'blocked' : 'active'}`}>
                  {user.isBlocked ? 'Blocked' : 'Active'}
                </span>
              </td>
              <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="user-table-actions">
                  <button
                    onClick={() => onToggleBlock(user._id, user.isBlocked ? 'unblock' : 'block')}
                    className={`btn btn-small ${user.isBlocked ? 'btn-success' : 'btn-secondary'}`}
                  >
                    {user.isBlocked ? 'Unblock' : 'Block'}
                  </button>
                  <button
                    onClick={() => onDelete(user._id)}
                    className="btn btn-small btn-danger"
                  >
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
};

export default UserTable;

