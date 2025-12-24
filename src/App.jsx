import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';
import LoadingSpinner from './components/shared/LoadingSpinner';

// Import langsung tanpa lazy loading untuk testing
import HomePage from './pages/public/HomePage';
import RoomDetailPage from './pages/public/RoomDetailPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

// Import animations
import './styles/animations.css';

// Loading fallback component
const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <LoadingSpinner />
  </div>
);

function App() {
  const [isAdmin, setIsAdmin] = useState(() => {
    // Check localStorage for admin token on initial load
    return localStorage.getItem('adminToken') === 'demo-token-123';
  });

  const handleLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('adminToken', 'demo-token-123');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('adminToken');
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'linear-gradient(to right, #4f46e5, #7c3aed)',
              color: '#fff',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            },
          }}
        />
        
        <Navbar isAdmin={isAdmin} onLogout={handleLogout} />
        
        <main className="flex-grow">
          <Suspense fallback={<PageLoading />}>
            <Routes>
              {/* Public Routes */}
              <Route 
                path="/" 
                element={
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <HomePage />
                  </motion.div>
                } 
              />
              
              <Route 
                path="/room/:id" 
                element={
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <RoomDetailPage />
                  </motion.div>
                } 
              />
              
              {/* Admin Routes */}
              <Route 
                path="/admin" 
                element={
                  isAdmin ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <AdminDashboard />
                    </motion.div>
                  ) : (
                    <Navigate to="/admin/login" replace />
                  )
                } 
              />
              
              <Route 
                path="/admin/login" 
                element={
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <AdminLogin onLogin={handleLogin} />
                  </motion.div>
                } 
              />
              
              {/* 404 Route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;