import { NavLink, useNavigate, useParams } from 'react-router-dom';
import {
  Zap,
  LayoutDashboard,
  FolderKanban,
  Workflow,
  MessageSquareText,
  Settings,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { useNexusStore } from '../store/useStore';
import styles from './Sidebar.module.css';

const MAIN_NAV = [
  { to: '/workspace', icon: <LayoutDashboard size={18} />, label: 'Projects', end: true },
];

const FRAMEWORK_NAV = [
  { slug: 'idea', label: 'Idea' },
  { slug: 'problem', label: 'Problem' },
  { slug: 'assumptions', label: 'Assumptions' },
  { slug: 'features', label: 'Features' },
  { slug: 'prioritization', label: 'Prioritization' },
  { slug: 'mvp', label: 'MVP Scope' },
  { slug: 'sprints', label: 'Sprint Planning' },
  { slug: 'feedback', label: 'Feedback' },
  { slug: 'decision', label: 'Decision' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const logout = useNexusStore((s) => s.logout);
  const currentProject = useNexusStore((s) => s.currentProject);
  const frameworkStages = useNexusStore((s) => s.frameworkStages);
  const { projectId } = useParams();

  const activeProjectId = projectId || currentProject?.projectId;

  const handleLogout = () => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/auth/logout
    logout();
    navigate('/');
  };

  return (
    <aside className={styles.sidebar}>
      {/* ── Logo ── */}
      <div className={styles.logoSection}>
        <div className={styles.logoIcon}>
          <Zap size={18} />
        </div>
        <span className={styles.logoText}>Nexus</span>
      </div>

      {/* ── Main Nav ── */}
      <nav className={styles.nav}>
        <div className={styles.navSection}>
          <span className={styles.navLabel}>Workspace</span>
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* ── Framework Nav (when project is active) ── */}
        {activeProjectId && (
          <div className={styles.navSection}>
            <span className={styles.navLabel}>Framework</span>
            {FRAMEWORK_NAV.map((item, i) => {
              const stage = frameworkStages.find((s) => s.slug === item.slug);
              return (
                <NavLink
                  key={item.slug}
                  to={`/workspace/project/${activeProjectId}/framework/${item.slug}`}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                  }
                >
                  <span
                    className={`${styles.stageIndicator} ${
                      stage?.completed ? styles.stageCompleted : ''
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span>{item.label}</span>
                  <ChevronRight size={14} className={styles.chevron} />
                </NavLink>
              );
            })}
          </div>
        )}
      </nav>

      {/* ── Bottom ── */}
      <div className={styles.bottom}>
        <button className={styles.navItem} onClick={handleLogout}>
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
