import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar, { Sidebar } from './components/Navbar';
import Chatbot from './components/Chatbot';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Diagnose from './pages/Diagnose';
import Result from './pages/Result';
import History from './pages/History';
import DiseaseLibrary from './pages/DiseaseLibrary';
import Marketplace from './pages/Marketplace';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminDiagnoses from './pages/AdminDiagnoses';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

const AppLayout = ({ children }) => {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      {user && <Sidebar />}
      <div className={user ? 'main-content' : ''}>
        {children}
      </div>
      {user && <Chatbot />}
    </>
  );
};

const AppRoutes = () => {
  const { user } = useAuth();
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
        <Route path="/diseases" element={<DiseaseLibrary />} />
        <Route path="/marketplace" element={<Marketplace />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/diagnose" element={<ProtectedRoute><Diagnose /></ProtectedRoute>} />
        <Route path="/result/:id" element={<ProtectedRoute><Result /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/diagnoses" element={<ProtectedRoute adminOnly><AdminDiagnoses /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AppLayout>
  );
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
      <Toaster position="top-right" toastOptions={{
        style: { borderRadius: 12, fontFamily: 'Inter, sans-serif', fontSize: 14 },
        success: { iconTheme: { primary: '#16a34a', secondary: 'white' } }
      }} />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
