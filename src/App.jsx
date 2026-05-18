import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProblemProvider } from './context/ProblemContext';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider } from './context/SettingsContext';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy-loaded pages for performance optimization
const AddProblem = lazy(() => import('./pages/AddProblem'));
const Profile = lazy(() => import('./pages/Profile'));
const RevisionList = lazy(() => import('./pages/RevisionList'));
const Analytics = lazy(() => import('./pages/Analytics'));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-slate-500 text-sm font-medium animate-pulse">Loading LeetTracker...</p>
    </div>
  </div>
);

// Router contents separated to access Auth State Context easily
const AppRoutes = () => {
  const { currentUser } = useAuth() || {};
  const isFirebaseConfigured = import.meta.env.VITE_FIREBASE_API_KEY;
  const isGuest = isFirebaseConfigured && !currentUser;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {isGuest ? (
        <Route path="*" element={<Landing />} />
      ) : (
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={
            <ErrorBoundary minimal>
              <Dashboard />
            </ErrorBoundary>
          } />
          <Route path="add" element={
            <Suspense fallback={<PageLoader />}>
              <ErrorBoundary minimal>
                <AddProblem />
              </ErrorBoundary>
            </Suspense>
          } />
          <Route path="edit/:id" element={
            <Suspense fallback={<PageLoader />}>
              <ErrorBoundary minimal>
                <AddProblem />
              </ErrorBoundary>
            </Suspense>
          } />
          <Route path="revisions" element={
            <Suspense fallback={<PageLoader />}>
              <ErrorBoundary minimal>
                <RevisionList />
              </ErrorBoundary>
            </Suspense>
          } />
          <Route path="analytics" element={
            <Suspense fallback={<PageLoader />}>
              <ErrorBoundary minimal>
                <Analytics />
              </ErrorBoundary>
            </Suspense>
          } />
          <Route path="profile" element={
            <Suspense fallback={<PageLoader />}>
              <ErrorBoundary minimal>
                <Profile />
              </ErrorBoundary>
            </Suspense>
          } />
        </Route>
      )}
    </Routes>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider>
          <SettingsProvider>
            <ProblemProvider>
              <Toaster position="top-right" />
              <Router>
                <AppRoutes />
              </Router>
            </ProblemProvider>
          </SettingsProvider>
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
