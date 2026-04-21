import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import TopNav from '../../components/TopNav';
import styles from './WorkspaceLayout.module.css';

export default function WorkspaceLayout() {
  return (
    <div className={styles.workspace}>
      <Sidebar />
      <div className={styles.main}>
        <TopNav />
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
