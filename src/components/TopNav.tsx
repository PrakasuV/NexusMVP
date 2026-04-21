import { useLocation } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';
import { useNexusStore } from '../store/useStore';
import styles from './TopNav.module.css';

export default function TopNav() {
  const user = useNexusStore((s) => s.user);
  const currentProject = useNexusStore((s) => s.currentProject);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/workspace') return 'Projects';
    if (path.includes('/idea')) return 'Idea';
    if (path.includes('/problem')) return 'Problem';
    if (path.includes('/assumptions')) return 'Assumptions';
    if (path.includes('/features')) return 'Features';
    if (path.includes('/prioritization')) return 'Prioritization';
    if (path.includes('/mvp')) return 'MVP Scope';
    if (path.includes('/sprints')) return 'Sprint Planning';
    if (path.includes('/feedback')) return 'Feedback';
    if (path.includes('/decision')) return 'Product Decision';
    return 'Workspace';
  };

  return (
    <header className={styles.topnav}>
      <div className={styles.left}>
        {currentProject && (
          <span className={styles.projectLabel}>{currentProject.projectName}</span>
        )}
        <h1 className={styles.pageTitle}>{getPageTitle()}</h1>
      </div>

      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input type="text" placeholder="Search…" className={styles.searchInput} />
        </div>

        <button className={styles.iconBtn}>
          <Bell size={18} />
        </button>

        <div className={styles.avatar}>
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  );
}
