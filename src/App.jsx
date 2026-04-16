import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Admin from './pages/Admin';
import User from './pages/User';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/protectedRoute'; //The file we created earlier

const App = () => {
  return (
      <Routes>
        {/* Default page for everyone */}
        <Route path="/" element={<User />} />

        {/* Login page */}
        <Route path="/login" element={<AdminLogin />} />

        {/* Protected Admin page - only accessible if role is 'admin' */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute roleRequired="admin">
              <Admin />
            </ProtectedRoute>
          } 
        />

        {/* Optional: Catch-all route for 404 errors */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
  );
};

export default App;
