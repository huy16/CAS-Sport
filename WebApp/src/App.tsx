import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Approvals from './pages/Approvals';
import ProofOfWorkout from './pages/ProofOfWorkout';
import EmployeeSettings from './pages/EmployeeSettings';
import StravaCallback from './pages/StravaCallback';
import RegisterSport from './pages/RegisterSport';
import { AuthProvider, useAuth } from './context/AuthContext';
import './index.css';
import './dashboard.css';
import type { ReactNode } from 'react';

// Simple wrapper to enforce login
function ProtectedRoute({ children, allowedRoles }: { children: ReactNode, allowedRoles?: ('hr' | 'employee')[] }) {
  const { role } = useAuth();
  if (!role) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/dashboard" replace />;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* HR Only Routes */}
          <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['hr']}><Dashboard /></ProtectedRoute>} />
          <Route path="/employees" element={<ProtectedRoute allowedRoles={['hr']}><Employees /></ProtectedRoute>} />
          <Route path="/employee-settings" element={<ProtectedRoute allowedRoles={['hr']}><EmployeeSettings /></ProtectedRoute>} />
          <Route path="/approvals" element={<ProtectedRoute allowedRoles={['hr']}><Approvals /></ProtectedRoute>} />

          {/* Shared or Employee Routes */}
          <Route path="/proof-of-workout" element={<ProtectedRoute><ProofOfWorkout /></ProtectedRoute>} />
          <Route path="/register-sport" element={<ProtectedRoute allowedRoles={['employee']}><RegisterSport /></ProtectedRoute>} />
          <Route path="/strava-callback" element={<StravaCallback />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
