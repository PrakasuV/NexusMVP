import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import RegisterPage from './pages/RegisterPage.tsx';
import WorkspaceLayout from './pages/workspace/WorkspaceLayout.tsx';
import ProjectDashboard from './pages/workspace/ProjectDashboard.tsx';
import FrameworkLayout from './pages/workspace/framework/FrameworkLayout.tsx';
import IdeaPage from './pages/workspace/framework/IdeaPage.tsx';
import AssumptionsPage from './pages/workspace/framework/AssumptionsPage.tsx';
import FeaturesPage from './pages/workspace/framework/FeaturesPage.tsx';
import PrioritizationPage from './pages/workspace/framework/PrioritizationPage.tsx';
import MvpScopePage from './pages/workspace/framework/MvpScopePage.tsx';
import SprintPlanningPage from './pages/workspace/framework/SprintPlanningPage.tsx';
import FeedbackPage from './pages/workspace/framework/FeedbackPage.tsx';
import DecisionPage from './pages/workspace/framework/DecisionPage.tsx';
import ProtectedRoute from './components/ProtectedRoute.tsx';

export default function App() {
  return (
    <div className="noise-overlay">
      <Routes>
        {/* ── Public ── */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ── Workspace (protected) ── */}
        <Route
          path="/workspace"
          element={
            <ProtectedRoute>
              <WorkspaceLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ProjectDashboard />} />
          <Route path="project/:projectId/framework" element={<FrameworkLayout />}>
            <Route index element={<Navigate to="idea" replace />} />
            <Route path="idea" element={<IdeaPage />} />
            <Route path="problem" element={<IdeaPage />} />
            <Route path="assumptions" element={<AssumptionsPage />} />
            <Route path="features" element={<FeaturesPage />} />
            <Route path="prioritization" element={<PrioritizationPage />} />
            <Route path="mvp" element={<MvpScopePage />} />
            <Route path="sprints" element={<SprintPlanningPage />} />
            <Route path="feedback" element={<FeedbackPage />} />
            <Route path="decision" element={<DecisionPage />} />
          </Route>
        </Route>

        {/* ── Fallback ── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
