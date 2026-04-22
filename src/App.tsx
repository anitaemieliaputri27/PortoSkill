import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './services/AuthContext';
import LandingPage from './pages/LandingPage';
import SkillTestPage from './pages/SkillTestPage';
import DashboardPage from './pages/DashboardPage';
import ProgramPage from './pages/ProgramPage';
import ProjectBriefPage from './pages/ProjectBriefPage';
import PortfolioPage from './pages/PortfolioPage';
import LoginPage from './pages/LoginPage';
import ExplorePage from './pages/ExplorePage';
import PricingPage from './pages/PricingPage';
import PaymentPage from './pages/PaymentPage';
import AboutPage from './pages/AboutPage';
import TeamLoginPage from './pages/TeamLoginPage';
import MentorLoginPage from './pages/MentorLoginPage';
import MentorDashboard from './pages/MentorDashboard';
import ProfilePage from './pages/ProfilePage';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/test" element={<SkillTestPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team-login" element={<TeamLoginPage />} />
          <Route path="/mentor-login" element={<MentorLoginPage />} />
          <Route path="/mentor-dashboard" element={<MentorDashboard />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/program/:id" element={<ProgramPage />} />
          <Route path="/project/:id" element={<ProjectBriefPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

