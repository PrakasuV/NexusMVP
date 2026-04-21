import { useNavigate, useParams } from 'react-router-dom';
import { Sparkles, CheckCircle2, Circle, XCircle } from 'lucide-react';
import { useNexusStore } from '../../../store/useStore';
import type { MvpCategory, MvpFeature } from '../../../types';
import styles from './Framework.module.css';

const CATEGORY_CONFIG: Record<MvpCategory, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  'must-have': {
    label: 'Must Have',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
    icon: <CheckCircle2 size={16} />,
  },
  'should-have': {
    label: 'Should Have',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.08)',
    icon: <CheckCircle2 size={16} />,
  },
  'could-have': {
    label: 'Could Have',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.08)',
    icon: <Circle size={16} />,
  },
  'wont-have': {
    label: "Won't Have",
    color: '#64748b',
    bg: 'rgba(100,116,139,0.08)',
    icon: <XCircle size={16} />,
  },
};

export default function MvpScopePage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const features = useNexusStore((s) => s.features);
  const mvpFeatures = useNexusStore((s) => s.mvpFeatures);
  const setMvpFeatures = useNexusStore((s) => s.setMvpFeatures);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const generateMvpScope = () => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/mvp/generate

    const sorted = [...features].sort((a, b) => b.priorityScore - a.priorityScore);
    const total = sorted.length;

    const mustCount = Math.ceil(total * 0.25);
    const shouldCount = Math.ceil(total * 0.25);
    const couldCount = Math.ceil(total * 0.3);

    const categorized: MvpFeature[] = sorted.map((f, i) => {
      let mvpCategory: MvpCategory;
      if (i < mustCount) mvpCategory = 'must-have';
      else if (i < mustCount + shouldCount) mvpCategory = 'should-have';
      else if (i < mustCount + shouldCount + couldCount) mvpCategory = 'could-have';
      else mvpCategory = 'wont-have';

      return { ...f, mvpCategory };
    });

    setMvpFeatures(categorized);
    setStageCompleted(6);
  };

  const grouped = (mvpFeatures.length > 0 ? mvpFeatures : []).reduce<Record<MvpCategory, MvpFeature[]>>(
    (acc, f) => {
      acc[f.mvpCategory].push(f);
      return acc;
    },
    { 'must-have': [], 'should-have': [], 'could-have': [], 'wont-have': [] }
  );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <Sparkles size={14} />
          Stage 6 — MVP Scope
        </div>
        <h2 className={styles.title}>MVP Scope Generation</h2>
        <p className={styles.subtitle}>
          Auto-categorize features into MoSCoW priorities based on their scores.
        </p>
      </div>

      {features.length === 0 ? (
        <div className={styles.emptyInline}>
          <h3>No features to scope</h3>
          <p>Create and prioritize features first.</p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 'var(--space-8)' }}>
            <button className={styles.primaryBtn} onClick={generateMvpScope}>
              <Sparkles size={16} />
              Generate MVP Scope
            </button>
          </div>

          {mvpFeatures.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
              {(Object.keys(grouped) as MvpCategory[]).map((cat) => {
                const cfg = CATEGORY_CONFIG[cat];
                return (
                  <div key={cat} style={{ borderRadius: 'var(--radius-lg)', background: cfg.bg, border: `1px solid ${cfg.color}22`, padding: 'var(--space-5)' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: cfg.color,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: 'var(--text-sm)',
                        marginBottom: 'var(--space-4)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {cfg.icon}
                      {cfg.label}
                      <span style={{ marginLeft: 'auto', opacity: 0.7 }}>{grouped[cat].length}</span>
                    </div>

                    {grouped[cat].length === 0 ? (
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-ghost)' }}>No features</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        {grouped[cat].map((f) => (
                          <div
                            key={f.id}
                            style={{
                              padding: 'var(--space-3)',
                              background: 'var(--bg-surface-1)',
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>
                              {f.title}
                            </div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-ghost)' }}>
                              Score: {f.priorityScore}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      <div className={styles.btnRow} style={{ marginTop: 'var(--space-8)' }}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate(`/workspace/project/${projectId}/framework/prioritization`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => {
            setStageCompleted(6);
            navigate(`/workspace/project/${projectId}/framework/sprints`);
          }}
        >
          Next: Sprint Planning →
        </button>
      </div>
    </div>
  );
}
