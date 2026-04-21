import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Shield, Plus, Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useNexusStore } from '../../../store/useStore';
import { generateId } from '../../../utils/helpers';
import type { Assumption } from '../../../types';
import styles from './Framework.module.css';

const RISK_TYPES = ['Value Risk', 'Usability Risk', 'Technical Risk'] as const;
const RISK_COLORS: Record<string, string> = {
  'Value Risk': styles.badgeDanger || '',
  'Usability Risk': styles.badgeWarning || '',
  'Technical Risk': styles.badgeCyan || '',
};

export default function AssumptionsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const assumptions = useNexusStore((s) => s.assumptions);
  const addAssumption = useNexusStore((s) => s.addAssumption);
  const removeAssumption = useNexusStore((s) => s.removeAssumption);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const [text, setText] = useState('');
  const [riskType, setRiskType] = useState<Assumption['riskType']>('Value Risk');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    // TODO BACKEND API CALL
    // Endpoint: POST /api/assumptions
    // Payload: { text, riskType }

    addAssumption({
      id: generateId(),
      text: text.trim(),
      riskType,
      createdAt: new Date().toISOString(),
    });

    setText('');
    if (assumptions.length >= 1) setStageCompleted(3);
  };

  const highestRisk = assumptions.reduce<Assumption | null>((highest, a) => {
    const riskOrder = { 'Value Risk': 3, 'Usability Risk': 2, 'Technical Risk': 1 };
    if (!highest || riskOrder[a.riskType] > riskOrder[highest.riskType]) return a;
    return highest;
  }, null);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <Shield size={14} />
          Stage 3 — Assumptions
        </div>
        <h2 className={styles.title}>Map Your Assumptions</h2>
        <p className={styles.subtitle}>
          Identify critical assumptions and classify them by risk type.
        </p>
      </div>

      {/* ── Add Form ── */}
      <form onSubmit={handleAdd} className={styles.form} style={{ marginBottom: 'var(--space-8)' }}>
        <div className={styles.field}>
          <label className={styles.label}>Assumption</label>
          <input
            type="text"
            className={styles.input}
            placeholder="e.g., Users will pay for premium features"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Risk Type</label>
          <select
            className={styles.select}
            value={riskType}
            onChange={(e) => setRiskType(e.target.value as Assumption['riskType'])}
          >
            {RISK_TYPES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className={styles.btnRow}>
          <button type="submit" className={styles.primaryBtn}>
            <Plus size={16} />
            Add Assumption
          </button>
        </div>
      </form>

      {/* ── Highest Risk Alert ── */}
      {highestRisk && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1rem',
            borderRadius: '10px',
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.15)',
            color: '#ef4444',
            fontSize: '0.8125rem',
            fontWeight: 500,
            marginBottom: '1.5rem',
          }}
        >
          <AlertTriangle size={16} />
          Highest risk: "{highestRisk.text}" — {highestRisk.riskType}
        </div>
      )}

      {/* ── Cards ── */}
      {assumptions.length === 0 ? (
        <div className={styles.emptyInline}>
          <h3>No assumptions yet</h3>
          <p>Add your first assumption above to start mapping product risks.</p>
        </div>
      ) : (
        <div className={styles.cardsGrid}>
          {assumptions.map((a) => (
            <div key={a.id} className={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span
                  className={styles.badge}
                  style={{
                    background:
                      a.riskType === 'Value Risk'
                        ? 'rgba(239,68,68,0.1)'
                        : a.riskType === 'Usability Risk'
                        ? 'rgba(234,179,8,0.1)'
                        : 'rgba(6,182,212,0.1)',
                    color:
                      a.riskType === 'Value Risk'
                        ? '#ef4444'
                        : a.riskType === 'Usability Risk'
                        ? '#eab308'
                        : '#06b6d4',
                  }}
                >
                  {a.riskType}
                </span>
                <button
                  className={styles.dangerBtn}
                  onClick={() => removeAssumption(a.id)}
                  style={{ padding: '4px 8px', fontSize: '12px' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {a.text}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className={styles.btnRow} style={{ marginTop: 'var(--space-8)' }}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate(`/workspace/project/${projectId}/framework/idea`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => {
            setStageCompleted(3);
            navigate(`/workspace/project/${projectId}/framework/features`);
          }}
        >
          Next: Features →
        </button>
      </div>
    </div>
  );
}
