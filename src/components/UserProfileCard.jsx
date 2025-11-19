import React from 'react'

function UserProfileCard({ user, onLogout }) {
  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default UserProfileCard
