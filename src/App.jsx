import './index.css';
import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserHomePage from './pages/UserHomePage';
import AdminDashboardPage from './pages/AdminDashboardPage';

export default function App() {
  const { isAuthenticated, user } = useAuth();

  function authPageElement(component) {
    if (isAuthenticated && user) {
      return <Navigate to={user.role === 'admin' ? '/admin' : '/user'} replace />;
    }
    return component;
  }

  function rootRedirect() {
    if (!isAuthenticated || !user) {
      return <Navigate to="/login" replace />;
    }
    return <Navigate to={user.role === 'admin' ? '/admin' : '/user'} replace />;
  }

  return (
    <Routes>
      <Route path="/" element={rootRedirect()} />

      <Route path="/login" element={authPageElement(<LoginPage />)} />
      <Route path="/register" element={authPageElement(<RegisterPage />)} />

      <Route
        path="/admin"
        element={(
          <ProtectedRoute requireRole="admin">
            <AdminDashboardPage />
          </ProtectedRoute>
        )}
      />

      <Route
        path="/user"
        element={(
          <ProtectedRoute requireRole="user">
            <UserHomePage />
          </ProtectedRoute>
        )}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}