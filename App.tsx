
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/Home';
import { AttractionsPage } from './pages/Attractions';
import { AttractionDetailsPage } from './pages/AttractionDetails';
import { EmergencyPage } from './pages/Emergency';
import { SafetyPage } from './pages/Safety';
import { ProfilePage } from './pages/Profile';
import { FavoritesPage } from './pages/Favorites';
import { LoginPage } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { RespondentDashboard } from './pages/RespondentDashboard';
import { StaffDashboard } from './pages/StaffDashboard';
import { GPSNavigationPage } from './pages/GPSNavigation';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AdvisoryProvider } from './contexts/AdvisoryContext';
import { IncidentProvider } from './contexts/IncidentContext';
import { AttractionProvider } from './contexts/AttractionContext';

// Protect routes that require authentication
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Basic role-based redirection if user is accessing the "root" but is not a tourist
  if (location.pathname === '/') {
    if (user?.role === 'admin') return <Navigate to="/admin" replace />;
    if (user?.role === 'respondent') return <Navigate to="/respondent" replace />;
    if (user?.role === 'staff') return <Navigate to="/staff" replace />;
  }

  return <>{children}</>;
};

const RoleRoute: React.FC<{ children: React.ReactNode, role: 'admin' | 'respondent' | 'staff' }> = ({ children, role }) => {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen relative shadow-2xl overflow-hidden">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } />
          <Route path="/attractions" element={
            <ProtectedRoute>
              <AttractionsPage />
            </ProtectedRoute>
          } />
          <Route path="/attraction/:id" element={
            <ProtectedRoute>
              <AttractionDetailsPage />
            </ProtectedRoute>
          } />
          <Route path="/emergency" element={
            <ProtectedRoute>
              <EmergencyPage />
            </ProtectedRoute>
          } />
          <Route path="/safety" element={
            <ProtectedRoute>
              <SafetyPage />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="/favorites" element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          } />
          <Route path="/navigation" element={
            <ProtectedRoute>
              <GPSNavigationPage />
            </ProtectedRoute>
          } />
          
          {/* Role Specific Routes */}
          <Route path="/admin" element={
            <RoleRoute role="admin">
              <AdminDashboard />
            </RoleRoute>
          } />

          <Route path="/respondent" element={
            <RoleRoute role="respondent">
              <RespondentDashboard />
            </RoleRoute>
          } />

           <Route path="/staff" element={
            <RoleRoute role="staff">
              <StaffDashboard />
            </RoleRoute>
          } />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Navigation />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AdvisoryProvider>
        <IncidentProvider>
          <AttractionProvider>
            <Router>
              <AppRoutes />
            </Router>
          </AttractionProvider>
        </IncidentProvider>
      </AdvisoryProvider>
    </AuthProvider>
  );
};

export default App;
