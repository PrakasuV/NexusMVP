import { useNavigate, useParams } from 'react-router-dom';
import { Rocket, TrendingUp, RotateCcw, Repeat, XCircle, Sparkles } from 'lucide-react';
import { useNexusStore } from '../../../store/useStore';
import type { ProductDecision, DecisionResult } from '../../../types';
import styles from './Framework.module.css';

const DECISION_CONFIG: Record<ProductDecision, { icon: React.ReactNode; label: string; color: string; bg: string; desc: string }> = {
  scale: {
    icon: <TrendingUp size={28} />,
    label: 'Scale Product',
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.08)',
    desc: 'Metrics indicate strong product-market fit. Invest in growth, expand features, and scale infrastructure.',
  },
  pivot: {
    icon: <RotateCcw size={28} />,
    label: 'Pivot Product',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.08)',
    desc: 'Core value proposition needs rethinking. Preserve what works, change approach to the market or problem.',
  },
  iterate: {
    icon: <Repeat size={28} />,
    label: 'Iterate',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.08)',
    desc: 'Promising signals but not yet proven. Continue improving based on feedback, run another cycle.',
  },
  stop: {
    icon: <XCircle size={28} />,
    label: 'Stop Development',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
    desc: 'Metrics indicate insufficient traction. Consider sunsetting the product and redirecting resources.',
  },
};

export default function DecisionPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const feedbackMetrics = useNexusStore((s) => s.feedbackMetrics);
  const decisionResult = useNexusStore((s) => s.decisionResult);
  const setDecisionResult = useNexusStore((s) => s.setDecisionResult);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const generateDecision = () => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/decision
    // Response: { recommendation, confidence, reasoning[] }

    if (!feedbackMetrics) return;

    const { userAdoption, featureUsage, userSatisfaction } = feedbackMetrics;
    const avg = (userAdoption + featureUsage + userSatisfaction) / 3;

    let recommendation: ProductDecision;
    let confidence: number;
    let reasoning: string[];

    if (avg >= 80) {
      recommendation = 'scale';
      confidence = Math.min(95, avg);
      reasoning = [
        `User adoption is strong at ${userAdoption}%`,
        `Feature usage indicates good engagement at ${featureUsage}%`,
        `User satisfaction is high at ${userSatisfaction}%`,
        'All core metrics exceed threshold for scaling',
      ];
    } else if (avg >= 60) {
      recommendation = 'iterate';
      confidence = Math.min(85, avg + 10);
      reasoning = [
        `Metrics show promise but need improvement`,
        `User adoption at ${userAdoption}% — room for growth`,
        `Feature usage at ${featureUsage}% — optimize key features`,
        'Recommend another iteration cycle with focused improvements',
      ];
    } else if (avg >= 40) {
      recommendation = 'pivot';
      confidence = Math.min(80, avg + 20);
      reasoning = [
        `Current approach shows limited traction`,
        `User adoption at ${userAdoption}% is below target`,
        `Satisfaction at ${userSatisfaction}% suggests value prop mismatch`,
        'Consider pivoting to a different market or approach',
      ];
    } else {
      recommendation = 'stop';
      confidence = Math.min(90, 100 - avg);
      reasoning = [
        `All metrics are below acceptable thresholds`,
        `User adoption at ${userAdoption}% indicates poor market fit`,
        `Low feature usage (${featureUsage}%) suggests product-problem mismatch`,
        'Recommend reallocating resources to other opportunities',
      ];
    }

    setDecisionResult({ recommendation, confidence, reasoning });
    setStageCompleted(9);
  };

  const d = decisionResult;
  const config = d ? DECISION_CONFIG[d.recommendation] : null;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <Rocket size={14} />
          Stage 9 — Product Decision
        </div>
        <h2 className={styles.title}>Product Decision Engine</h2>
        <p className={styles.subtitle}>
          Based on your feedback metrics, receive an AI-powered recommendation.
        </p>
      </div>

      {!feedbackMetrics ? (
        <div className={styles.emptyInline}>
          <h3>No feedback data available</h3>
          <p>Go back and load feedback metrics first.</p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 'var(--space-8)' }}>
            <button className={styles.primaryBtn} onClick={generateDecision}>
              <Sparkles size={16} />
              Generate Recommendation
            </button>
          </div>

          {d && config && (
            <div style={{ animation: 'fadeInUp 0.5s var(--ease-out)' }}>
              {/* ── Recommendation Card ── */}
              <div
                style={{
                  padding: 'var(--space-8)',
                  borderRadius: 'var(--radius-xl)',
                  background: config.bg,
                  border: `1px solid ${config.color}33`,
                  marginBottom: 'var(--space-8)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 'var(--radius-lg)',
                    background: `${config.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: config.color,
                    margin: '0 auto var(--space-5)',
                  }}
                >
                  {config.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-2xl)',
                    fontWeight: 800,
                    color: config.color,
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {config.label}
                </h3>
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-secondary)',
                    maxWidth: '500px',
                    margin: '0 auto var(--space-5)',
                    lineHeight: 1.6,
                  }}
                >
                  {config.desc}
                </p>

                {/* Confidence meter */}
                <div style={{ maxWidth: 300, margin: '0 auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>
                    <span>Confidence</span>
                    <span style={{ fontWeight: 700, color: config.color }}>{d.confidence}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-surface-2)' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${d.confidence}%`,
                        borderRadius: 4,
                        background: config.color,
                        transition: 'width 0.6s var(--ease-out)',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* ── Reasoning ── */}
              <div className={styles.card} style={{ padding: 'var(--space-6)' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-base)',
                    fontWeight: 700,
                    marginBottom: 'var(--space-4)',
                  }}
                >
                  Reasoning
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {d.reasoning.map((r, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--space-3)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: config.color,
                          flexShrink: 0,
                          marginTop: 7,
                        }}
                      />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </>
      )}

      <div className={styles.btnRow} style={{ marginTop: 'var(--space-8)' }}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate(`/workspace/project/${projectId}/framework/feedback`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate('/workspace')}
        >
          Back to Projects
        </button>
      </div>
    </div>
  );
}
