import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FolderKanban, Clock, ArrowRight } from 'lucide-react';
import { useNexusStore } from '../../store/useStore';
import { generateId, formatDate } from '../../utils/helpers';
import Modal from '../../components/Modal';
import styles from './ProjectDashboard.module.css';

export default function ProjectDashboard() {
  const navigate = useNavigate();
  const projects = useNexusStore((s) => s.projects);
  const addProject = useNexusStore((s) => s.addProject);
  const setCurrentProject = useNexusStore((s) => s.setCurrentProject);
  const user = useNexusStore((s) => s.user);
  const [showModal, setShowModal] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    // TODO BACKEND API CALL
    // Endpoint: POST /api/projects
    // Payload: { projectName, description }

    const project = {
      projectId: generateId(),
      projectName: projectName.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      ownerId: user?.id || '',
    };

    addProject(project);
    setProjectName('');
    setDescription('');
    setShowModal(false);
  };

  const openProject = (project: typeof projects[0]) => {
    setCurrentProject(project);
    navigate(`/workspace/project/${project.projectId}/framework`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Your Projects</h2>
          <p className={styles.subtitle}>
            Create and manage product development projects.
          </p>
        </div>
        <button className={styles.createBtn} onClick={() => setShowModal(true)}>
          <Plus size={18} />
          New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <FolderKanban size={40} />
          </div>
          <h3 className={styles.emptyTitle}>No projects yet</h3>
          <p className={styles.emptyDesc}>
            Create your first project to start building your MVP.
          </p>
          <button className={styles.createBtn} onClick={() => setShowModal(true)}>
            <Plus size={18} />
            Create First Project
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {projects.map((project, i) => (
            <button
              key={project.projectId}
              className={styles.card}
              onClick={() => openProject(project)}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className={styles.cardTop}>
                <div className={styles.cardIcon}>
                  <FolderKanban size={20} />
                </div>
                <ArrowRight size={16} className={styles.cardArrow} />
              </div>
              <h3 className={styles.cardTitle}>{project.projectName}</h3>
              <p className={styles.cardDesc}>
                {project.description || 'No description'}
              </p>
              <div className={styles.cardMeta}>
                <Clock size={12} />
                <span>{formatDate(project.createdAt)}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ── Create Modal ── */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Project">
        <form onSubmit={handleCreate} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Project Name</label>
            <input
              type="text"
              className={styles.input}
              placeholder="My Awesome Product"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              autoFocus
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              placeholder="Brief description of the product…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Create Project
            <ArrowRight size={16} />
          </button>
        </form>
      </Modal>
    </div>
  );
}
