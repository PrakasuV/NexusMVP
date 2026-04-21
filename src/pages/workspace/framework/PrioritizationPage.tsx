import { useNavigate, useParams } from 'react-router-dom';
import { BarChart3, TrendingUp, ArrowUpDown } from 'lucide-react';
import { useNexusStore } from '../../../store/useStore';
import styles from './Framework.module.css';

const PRIORITY_COLOR: Record<string, { bg: string; color: string }> = {
  critical: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' },
  high: { bg: 'rgba(249,115,22,0.1)', color: '#f97316' },
  medium: { bg: 'rgba(234,179,8,0.1)', color: '#eab308' },
  low: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e' },
};

export default function PrioritizationPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const features = useNexusStore((s) => s.features);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const sorted = [...features].sort((a, b) => b.priorityScore - a.priorityScore);
  const maxScore = sorted.length > 0 ? sorted[0].priorityScore : 1;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <BarChart3 size={14} />
          Stage 5 — Prioritization
        </div>
        <h2 className={styles.title}>Feature Prioritization Engine</h2>
        <p className={styles.subtitle}>
          Features ranked by composite score based on User Value, Business Impact, Effort, and Risk.
        </p>
      </div>

      {/* ── Summary Metrics ── */}
      <div className={styles.metricsRow}>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Total Features</div>
          <div className={styles.metricValue}>{features.length}</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Highest Score</div>
          <div className={styles.metricValue} style={{ color: 'var(--accent-emerald)' }}>
            {sorted.length > 0 ? sorted[0].priorityScore : '—'}
          </div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Avg Score</div>
          <div className={styles.metricValue} style={{ color: 'var(--cyan)' }}>
            {features.length > 0
              ? (features.reduce((sum, f) => sum + f.priorityScore, 0) / features.length).toFixed(1)
              : '—'}
          </div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Critical</div>
          <div className={styles.metricValue} style={{ color: 'var(--danger)' }}>
            {features.filter((f) => f.priority === 'critical').length}
          </div>
        </div>
      </div>

      {/* ── Ranking Table ── */}
      {sorted.length === 0 ? (
        <div className={styles.emptyInline}>
          <h3>No features to prioritize</h3>
          <p>Go back and create features first.</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: 50 }}>Rank</th>
                <th>Feature</th>
                <th>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    User Value <TrendingUp size={12} />
                  </div>
                </th>
                <th>Biz Impact</th>
                <th>Effort</th>
                <th>Risk</th>
                <th>Priority</th>
                <th>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Score <ArrowUpDown size={12} />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((f, i) => (
                <tr key={f.id}>
                  <td>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.8125rem',
                        color: i < 3 ? 'var(--primary)' : 'var(--text-ghost)',
                      }}
                    >
                      #{i + 1}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{f.title}</td>
                  <td>{f.userValue}/10</td>
                  <td>{f.businessImpact}/10</td>
                  <td>{f.effort}/10</td>
                  <td>{f.risk}/10</td>
                  <td>
                    <span
                      className={styles.badge}
                      style={{
                        background: PRIORITY_COLOR[f.priority]?.bg,
                        color: PRIORITY_COLOR[f.priority]?.color,
                      }}
                    >
                      {f.priority}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div
                        style={{
                          width: `${(f.priorityScore / maxScore) * 80}px`,
                          height: '6px',
                          borderRadius: '3px',
                          background:
                            f.priorityScore >= 70
                              ? 'var(--accent-emerald)'
                              : f.priorityScore >= 40
                              ? 'var(--cyan)'
                              : 'var(--accent-orange)',
                        }}
                      />
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.875rem' }}>
                        {f.priorityScore}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={styles.btnRow} style={{ marginTop: 'var(--space-8)' }}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate(`/workspace/project/${projectId}/framework/features`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => {
            setStageCompleted(5);
            navigate(`/workspace/project/${projectId}/framework/mvp`);
          }}
        >
          Next: MVP Scope →
        </button>
      </div>
    </div>
  );
}
