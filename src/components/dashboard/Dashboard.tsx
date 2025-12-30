import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { signOut } from '../../services/firebase';
import { useNavigate } from 'react-router-dom';
import './dashboard.scss';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1>Dashboard</h1>
        <button onClick={handleSignOut} className="dashboard__signout">
          Sign Out
        </button>
      </div>
      <div className="dashboard__content">
        <p>Welcome, {user?.email}!</p>
        <p>Dashboard content coming soon...</p>
      </div>
    </div>
  );
};
