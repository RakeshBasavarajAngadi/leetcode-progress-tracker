import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const isFirebaseConfigured = import.meta.env.VITE_FIREBASE_API_KEY;

  if (!isFirebaseConfigured) {
    // If Firebase isn't configured, we allow access to everything so the app doesn't break locally
    // The user will see a warning in the console
    return children;
  }

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
