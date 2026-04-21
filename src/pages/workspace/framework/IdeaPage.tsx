import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Lightbulb, Save, CheckCircle2 } from 'lucide-react';
import { useNexusStore } from '../../../store/useStore';
import styles from './Framework.module.css';

export default function IdeaPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const ideaData = useNexusStore((s) => s.ideaData);
  const setIdeaData = useNexusStore((s) => s.setIdeaData);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const [projectIdea, setProjectIdea] = useState(ideaData?.projectIdea || '');
  const [targetUsers, setTargetUsers] = useState(ideaData?.targetUsers || '');
  const [problemStatement, setProblemStatement] = useState(ideaData?.problemStatement || '');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!projectIdea.trim()) return;

    // TODO BACKEND API CALL
    // Endpoint: POST /api/framework/idea
    // Payload: { projectIdea, targetUsers, problemStatement }

    setIdeaData({
      projectIdea: projectIdea.trim(),
      targetUsers: targetUsers.trim(),
      problemStatement: problemStatement.trim(),
    });

    setStageCompleted(1);
    setStageCompleted(2);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <Lightbulb size={14} />
          Stage 1 & 2 — Idea & Problem
        </div>
        <h2 className={styles.title}>Define Your Product Concept</h2>
        <p className={styles.subtitle}>
          Describe your product idea, who it's for, and the core problem you're solving.
        </p>
      </div>

      {saved && (
        <div className={styles.successBanner}>
          <CheckCircle2 size={16} />
          Idea saved successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Product Idea</label>
          <textarea
            className={styles.textarea}
            placeholder="Describe your product concept in a few sentences…"
            value={projectIdea}
            onChange={(e) => setProjectIdea(e.target.value)}
            rows={4}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Target Users</label>
          <textarea
            className={styles.textarea}
            placeholder="Who are the primary users of this product? Describe their roles, behaviors, and needs…"
            value={targetUsers}
            onChange={(e) => setTargetUsers(e.target.value)}
            rows={3}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Problem Statement</label>
          <textarea
            className={styles.textarea}
            placeholder="What specific problem does this product solve? Why does this problem matter?…"
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            rows={4}
          />
        </div>

        <div className={styles.btnRow}>
          <button type="submit" className={styles.primaryBtn}>
            <Save size={16} />
            Save & Continue
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() =>
              navigate(`/workspace/project/${projectId}/framework/assumptions`)
            }
          >
            Next: Assumptions →
          </button>
        </div>
      </form>
    </div>
  );
}
