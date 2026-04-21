import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layers, Plus, Pencil, Trash2, CheckCircle2, X, Sparkles, Loader2, Brain, RefreshCw } from 'lucide-react';
import { useNexusStore } from '../../../store/useStore';
import { generateId, calculatePriorityScore } from '../../../utils/helpers';
import Modal from '../../../components/Modal';
import type { Feature, FeaturePriority, FeatureStatus } from '../../../types';
import styles from './Framework.module.css';

const PRIORITIES: FeaturePriority[] = ['critical', 'high', 'medium', 'low'];
const STATUSES: FeatureStatus[] = ['backlog', 'in-progress', 'review', 'done'];

const PRIORITY_COLOR: Record<FeaturePriority, { bg: string; color: string }> = {
  critical: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444' },
  high: { bg: 'rgba(249,115,22,0.1)', color: '#f97316' },
  medium: { bg: 'rgba(234,179,8,0.1)', color: '#eab308' },
  low: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e' },
};

const STATUS_LABEL: Record<FeatureStatus, string> = {
  backlog: 'Backlog',
  'in-progress': 'In Progress',
  review: 'Review',
  done: 'Done',
};

interface AiAnalysis {
  priority: FeaturePriority;
  effort: number;
  risk: number;
  userValue: number;
  businessImpact: number;
  reasoning: string;
}

const emptyForm = () => ({
  title: '',
  description: '',
  status: 'backlog' as FeatureStatus,
});

export default function FeaturesPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const features = useNexusStore((s) => s.features);
  const addFeature = useNexusStore((s) => s.addFeature);
  const updateFeature = useNexusStore((s) => s.updateFeature);
  const removeFeature = useNexusStore((s) => s.removeFeature);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm());
  const [aiAnalysis, setAiAnalysis] = useState<AiAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm());
    setAiAnalysis(null);
    setAnalyzed(false);
    setShowModal(true);
  };

  const openEdit = (f: Feature) => {
    setEditId(f.id);
    setForm({
      title: f.title,
      description: f.description,
      status: f.status,
    });
    setAiAnalysis({
      priority: f.priority,
      effort: f.effort,
      risk: f.risk,
      userValue: f.userValue,
      businessImpact: f.businessImpact,
      reasoning: 'Previously analyzed values.',
    });
    setAnalyzed(true);
    setShowModal(true);
  };

  const runAiAnalysis = async () => {
    if (!form.title.trim()) return;
    setAnalyzing(true);

    try {
      // TODO BACKEND API CALL
      // Endpoint: POST /api/features/ai-analyze
      // Payload: { title: string, description: string }
      // Response: { priority, effort, risk, userValue, businessImpact, reasoning }
      // The backend should call an AI/LLM service to evaluate the feature

      // Mock AI analysis for frontend demo
      await new Promise((r) => setTimeout(r, 1500));

      const title = form.title.toLowerCase();
      const desc = form.description.toLowerCase();
      const combined = title + ' ' + desc;

      let priority: FeaturePriority = 'medium';
      let effort = 5;
      let risk = 3;
      let userValue = 5;
      let businessImpact = 5;
      let reasoning = '';

      // Simulate AI reasoning based on keywords
      if (/auth|security|login|payment|encrypt|compliance/i.test(combined)) {
        priority = 'critical';
        effort = 7;
        risk = 6;
        userValue = 8;
        businessImpact = 9;
        reasoning = 'This feature involves security/authentication concerns, which are critical for user trust and regulatory compliance. High business impact due to risk of data exposure.';
      } else if (/dashboard|analytics|report|metric|insight/i.test(combined)) {
        priority = 'high';
        effort = 6;
        risk = 3;
        userValue = 8;
        businessImpact = 7;
        reasoning = 'Data visibility features drive user engagement and informed decision-making. Moderate effort with clear business value through improved user retention.';
      } else if (/notification|alert|email|message|chat/i.test(combined)) {
        priority = 'medium';
        effort = 4;
        risk = 2;
        userValue = 6;
        businessImpact = 5;
        reasoning = 'Communication features enhance user engagement but are not core differentiators. Relatively low risk and effort make this a solid investment.';
      } else if (/theme|color|font|dark.?mode|ui|style|animation/i.test(combined)) {
        priority = 'low';
        effort = 3;
        risk = 1;
        userValue = 4;
        businessImpact = 3;
        reasoning = 'Visual/cosmetic improvements have low direct business impact but contribute to user satisfaction. Low effort and risk make them good fill-in tasks.';
      } else if (/api|integrat|third.?party|webhook|sync/i.test(combined)) {
        priority = 'high';
        effort = 8;
        risk = 5;
        userValue = 7;
        businessImpact = 8;
        reasoning = 'Integration features expand the product ecosystem and unlock new user workflows. Higher effort and risk due to external dependencies.';
      } else if (/search|filter|sort|pagina/i.test(combined)) {
        priority = 'high';
        effort = 5;
        risk = 2;
        userValue = 9;
        businessImpact = 6;
        reasoning = 'Search and filtering are high-utility features that directly improve user productivity. Low risk with strong user value.';
      } else if (/onboard|tutorial|wizard|setup|guide/i.test(combined)) {
        priority = 'medium';
        effort = 5;
        risk = 2;
        userValue = 7;
        businessImpact = 6;
        reasoning = 'Onboarding features reduce churn and improve activation rates. Moderate effort with measurable impact on conversion funnels.';
      } else {
        // Generate semi-random but consistent values from title hash
        let hash = 0;
        for (let i = 0; i < form.title.length; i++) {
          hash = ((hash << 5) - hash + form.title.charCodeAt(i)) | 0;
        }
        const abs = Math.abs(hash);
        effort = (abs % 7) + 3;
        risk = (abs % 5) + 2;
        userValue = (abs % 6) + 4;
        businessImpact = (abs % 6) + 3;
        const priorities: FeaturePriority[] = ['critical', 'high', 'medium', 'low'];
        priority = priorities[(abs % 4)];
        reasoning = `AI analysis based on feature scope and complexity. The title and description suggest ${priority} priority with moderate development effort.`;
      }

      setAiAnalysis({ priority, effort, risk, userValue, businessImpact, reasoning });
      setAnalyzed(true);
    } catch {
      // If AI fails, set default values
      setAiAnalysis({
        priority: 'medium',
        effort: 5,
        risk: 3,
        userValue: 5,
        businessImpact: 5,
        reasoning: 'Unable to analyze — using default values.',
      });
      setAnalyzed(true);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !aiAnalysis) return;

    const score = calculatePriorityScore(aiAnalysis.userValue, aiAnalysis.businessImpact, aiAnalysis.effort, aiAnalysis.risk);

    if (editId) {
      // TODO BACKEND API CALL
      // Endpoint: PUT /api/features/:id
      updateFeature(editId, {
        title: form.title,
        description: form.description,
        status: form.status,
        priority: aiAnalysis.priority,
        effort: aiAnalysis.effort,
        risk: aiAnalysis.risk,
        userValue: aiAnalysis.userValue,
        businessImpact: aiAnalysis.businessImpact,
        priorityScore: score,
      });
    } else {
      // TODO BACKEND API CALL
      // Endpoint: POST /api/features
      addFeature({
        id: generateId(),
        title: form.title,
        description: form.description,
        status: form.status,
        priority: aiAnalysis.priority,
        effort: aiAnalysis.effort,
        risk: aiAnalysis.risk,
        userValue: aiAnalysis.userValue,
        businessImpact: aiAnalysis.businessImpact,
        priorityScore: score,
        createdAt: new Date().toISOString(),
      });
    }

    setShowModal(false);
    if (features.length >= 0) setStageCompleted(4);
  };

  const handleDelete = (id: string) => {
    // TODO BACKEND API CALL
    // Endpoint: DELETE /api/features/:id
    removeFeature(id);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <Layers size={14} />
          Stage 4 — Features
        </div>
        <h2 className={styles.title}>Feature Management</h2>
        <p className={styles.subtitle}>
          Create, edit, and manage features as issues. Each feature gets scored for prioritization.
        </p>
      </div>

      <div style={{ marginBottom: 'var(--space-6)' }}>
        <button className={styles.primaryBtn} onClick={openCreate}>
          <Plus size={16} />
          Create Feature
        </button>
      </div>

      {features.length === 0 ? (
        <div className={styles.emptyInline}>
          <h3>No features yet</h3>
          <p>Create your first feature to start building your product backlog.</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Effort</th>
                <th>Score</th>
                <th style={{ width: 100 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {features.map((f) => (
                <tr key={f.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>
                      {f.title}
                    </div>
                    {f.description && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-ghost)' }}>
                        {f.description.slice(0, 60)}{f.description.length > 60 ? '…' : ''}
                      </div>
                    )}
                  </td>
                  <td>
                    <span
                      className={styles.badge}
                      style={{
                        background: PRIORITY_COLOR[f.priority].bg,
                        color: PRIORITY_COLOR[f.priority].color,
                      }}
                    >
                      {f.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.badge} ${styles.badgePrimary}`}>
                      {STATUS_LABEL[f.status]}
                    </span>
                  </td>
                  <td>{f.effort}/10</td>
                  <td>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                      {f.priorityScore}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      <button
                        className={styles.secondaryBtn}
                        style={{ padding: '4px 8px', fontSize: '12px' }}
                        onClick={() => openEdit(f)}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        className={styles.dangerBtn}
                        style={{ padding: '4px 8px', fontSize: '12px' }}
                        onClick={() => handleDelete(f.id)}
                      >
                        <Trash2 size={13} />
                      </button>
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
          onClick={() => navigate(`/workspace/project/${projectId}/framework/assumptions`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => {
            setStageCompleted(4);
            navigate(`/workspace/project/${projectId}/framework/prioritization`);
          }}
        >
          Next: Prioritization →
        </button>
      </div>

      {/* ── Create / Edit Modal ── */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editId ? 'Edit Feature' : 'Create Feature'}
      >
        <form onSubmit={handleSave} className={styles.form}>
          {/* ── Step 1: Title & Description ── */}
          <div className={styles.field}>
            <label className={styles.label}>Title</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Feature title"
              value={form.title}
              onChange={(e) => {
                setForm({ ...form, title: e.target.value });
                if (analyzed) { setAnalyzed(false); setAiAnalysis(null); }
              }}
              autoFocus
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              placeholder="Describe the feature — the more detail you provide, the better the AI analysis…"
              value={form.description}
              onChange={(e) => {
                setForm({ ...form, description: e.target.value });
                if (analyzed) { setAnalyzed(false); setAiAnalysis(null); }
              }}
              rows={3}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Status</label>
            <select
              className={styles.select}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as FeatureStatus })}
            >
              {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </select>
          </div>

          {/* ── AI Analysis Trigger ── */}
          {!analyzed && (
            <button
              type="button"
              className={styles.aiBtn}
              onClick={runAiAnalysis}
              disabled={analyzing || !form.title.trim()}
            >
              {analyzing ? (
                <>
                  <Loader2 size={16} className={styles.spinIcon} />
                  Analyzing feature…
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Analyze with AI
                </>
              )}
            </button>
          )}

          {/* ── AI Results ── */}
          {analyzed && aiAnalysis && (
            <div className={styles.aiResults}>
              <div className={styles.aiResultsHeader}>
                <div className={styles.aiResultsTitle}>
                  <Brain size={16} />
                  AI Analysis
                </div>
                <button
                  type="button"
                  className={styles.aiRerunBtn}
                  onClick={runAiAnalysis}
                  disabled={analyzing}
                  title="Re-analyze"
                >
                  <RefreshCw size={14} className={analyzing ? styles.spinIcon : ''} />
                </button>
              </div>

              <div className={styles.aiReasoning}>{aiAnalysis.reasoning}</div>

              <div className={styles.aiMetricsGrid}>
                <div className={styles.aiMetricCard}>
                  <div className={styles.aiMetricLabel}>Priority</div>
                  <div className={styles.aiMetricValue}>
                    <span
                      className={styles.badge}
                      style={{
                        background: PRIORITY_COLOR[aiAnalysis.priority].bg,
                        color: PRIORITY_COLOR[aiAnalysis.priority].color,
                      }}
                    >
                      {aiAnalysis.priority}
                    </span>
                  </div>
                </div>
                <div className={styles.aiMetricCard}>
                  <div className={styles.aiMetricLabel}>User Value</div>
                  <div className={styles.aiMetricValue}>
                    <div className={styles.aiBar}>
                      <div className={styles.aiBarFill} style={{ width: `${aiAnalysis.userValue * 10}%`, background: 'var(--cyan)' }} />
                    </div>
                    <span className={styles.aiMetricNum}>{aiAnalysis.userValue}/10</span>
                  </div>
                </div>
                <div className={styles.aiMetricCard}>
                  <div className={styles.aiMetricLabel}>Business Impact</div>
                  <div className={styles.aiMetricValue}>
                    <div className={styles.aiBar}>
                      <div className={styles.aiBarFill} style={{ width: `${aiAnalysis.businessImpact * 10}%`, background: 'var(--primary)' }} />
                    </div>
                    <span className={styles.aiMetricNum}>{aiAnalysis.businessImpact}/10</span>
                  </div>
                </div>
                <div className={styles.aiMetricCard}>
                  <div className={styles.aiMetricLabel}>Effort</div>
                  <div className={styles.aiMetricValue}>
                    <div className={styles.aiBar}>
                      <div className={styles.aiBarFill} style={{ width: `${aiAnalysis.effort * 10}%`, background: 'var(--accent-amber)' }} />
                    </div>
                    <span className={styles.aiMetricNum}>{aiAnalysis.effort}/10</span>
                  </div>
                </div>
                <div className={styles.aiMetricCard}>
                  <div className={styles.aiMetricLabel}>Risk</div>
                  <div className={styles.aiMetricValue}>
                    <div className={styles.aiBar}>
                      <div className={styles.aiBarFill} style={{ width: `${aiAnalysis.risk * 10}%`, background: 'var(--accent-rose)' }} />
                    </div>
                    <span className={styles.aiMetricNum}>{aiAnalysis.risk}/10</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            className={styles.primaryBtn}
            style={{ width: '100%', justifyContent: 'center' }}
            disabled={!analyzed || !aiAnalysis}
          >
            <CheckCircle2 size={16} />
            {editId ? 'Update Feature' : 'Create Feature'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
