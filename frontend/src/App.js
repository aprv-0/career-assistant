import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PersonalityAssessment from './pages/PersonalityAssessment';
import SkillsAnalysis from './pages/SkillsAnalysis';
import JobMarketTrends from './pages/JobMarketTrends';
import Navbar from './components/Navbar';
import NetworkingOpportunities from './pages/NetworkingOpportunities';
import CareerPlanning from './pages/CareerPlanning';
import InterviewPreparation from './pages/InterviewPreparation';
import CareerQuiz from './pages/CareerQuiz';
import SkillEnhancement from './pages/SkillEnhancement';
import ProgressTracker from './pages/ProgressTracker';
import ProfileDashboard from './pages/ProfileDashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="flex justify-center items-center min-h-64">
      <div className="text-lg text-slate-400">Loading...</div>
    </div>;
  }
  
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
          <Navbar />
          <main>
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/personality-assessment" 
              element={
                <ProtectedRoute>
                  <PersonalityAssessment />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/skills-analysis" 
              element={
                <ProtectedRoute>
                  <SkillsAnalysis />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/job-market-trends" 
              element={
                <ProtectedRoute>
                  <JobMarketTrends />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/networking-opportunities" 
              element={
                <ProtectedRoute>
                  <NetworkingOpportunities />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/interview-preparation" 
              element={
                <ProtectedRoute>
                  <InterviewPreparation />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/career-planning" 
              element={
                <ProtectedRoute>
                  <CareerPlanning />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/career-quiz" 
              element={
                <ProtectedRoute>
                  <CareerQuiz />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/skill-enhancement" 
              element={
                <ProtectedRoute>
                  <SkillEnhancement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/progress-tracker" 
              element={
                <ProtectedRoute>
                  <ProgressTracker />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile-dashboard" 
              element={
                <ProtectedRoute>
                  <ProfileDashboard />
                </ProtectedRoute>
              } 
            />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
