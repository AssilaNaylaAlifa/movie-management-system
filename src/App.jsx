import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login"; 
import Dashboard from "./pages/Dashboard";
import Film from "./pages/Film"; 
// Import komponen proteksi
import { ProtectedRoute, PublicRoute } from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman Login diproteksi PublicRoute (kalau udah login, ga bisa ke sini lagi) */}
        <Route 
          path="/" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        
        {/* Halaman Dashboard & Film dikunci total dengan ProtectedRoute */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/film" 
          element={
            <ProtectedRoute>
              <Film />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;