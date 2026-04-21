import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TrendingUp, BarChart3, Users, Star, RefreshCw } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useNexusStore } from '../../../store/useStore';
import type { FeedbackMetrics } from '../../../types';
import styles from './Framework.module.css';

// Mock data generator for demo
function generateMockMetrics(): FeedbackMetrics {
  return {
    userAdoption: Math.floor(Math.random() * 40) + 60,
    featureUsage: Math.floor(Math.random() * 30) + 50,
    userSatisfaction: Math.floor(Math.random() * 20) + 70,
    retentionData: [
      { week: 'Week 1', value: 100 },
      { week: 'Week 2', value: 85 + Math.floor(Math.random() * 10) },
      { week: 'Week 3', value: 70 + Math.floor(Math.random() * 15) },
      { week: 'Week 4', value: 60 + Math.floor(Math.random() * 15) },
      { week: 'Week 5', value: 55 + Math.floor(Math.random() * 15) },
      { week: 'Week 6', value: 50 + Math.floor(Math.random() * 15) },
    ],
    adoptionData: [
      { day: 'Mon', users: 120 + Math.floor(Math.random() * 80) },
      { day: 'Tue', users: 150 + Math.floor(Math.random() * 80) },
      { day: 'Wed', users: 180 + Math.floor(Math.random() * 80) },
      { day: 'Thu', users: 160 + Math.floor(Math.random() * 80) },
      { day: 'Fri', users: 200 + Math.floor(Math.random() * 80) },
      { day: 'Sat', users: 90 + Math.floor(Math.random() * 60) },
      { day: 'Sun', users: 80 + Math.floor(Math.random() * 60) },
    ],
    featureUsageData: [
      { feature: 'Dashboard', usage: 85 + Math.floor(Math.random() * 15) },
      { feature: 'Reports', usage: 60 + Math.floor(Math.random() * 20) },
      { feature: 'Search', usage: 70 + Math.floor(Math.random() * 20) },
      { feature: 'Settings', usage: 30 + Math.floor(Math.random() * 20) },
      { feature: 'Collab', usage: 45 + Math.floor(Math.random() * 20) },
    ],
  };
}

const PIE_COLORS = ['#7c3aed', '#06b6d4', '#f97316', '#22c55e', '#f43f5e'];

export default function FeedbackPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const feedbackMetrics = useNexusStore((s) => s.feedbackMetrics);
  const setFeedbackMetrics = useNexusStore((s) => s.setFeedbackMetrics);
  const setStageCompleted = useNexusStore((s) => s.setStageCompleted);

  const loadMetrics = () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/feedback
    // Response: { userAdoption, featureUsage, userSatisfaction, retentionData, adoptionData, featureUsageData }

    const mock = generateMockMetrics();
    setFeedbackMetrics(mock);
    setStageCompleted(8);
  };

  const m = feedbackMetrics;

  return (
    <div className={styles.page} style={{ maxWidth: '1100px' }}>
      <div className={styles.header}>
        <div className={styles.stageLabel}>
          <TrendingUp size={14} />
          Stage 8 — Feedback
        </div>
        <h2 className={styles.title}>Feedback Dashboard</h2>
        <p className={styles.subtitle}>
          Analyze post-launch metrics to inform your product decision.
        </p>
      </div>

      <div style={{ marginBottom: 'var(--space-8)' }}>
        <button className={styles.primaryBtn} onClick={loadMetrics}>
          <RefreshCw size={16} />
          {m ? 'Refresh Metrics' : 'Load Feedback Data'}
        </button>
      </div>

      {!m ? (
        <div className={styles.emptyInline}>
          <h3>No feedback data yet</h3>
          <p>Click "Load Feedback Data" to simulate post-launch metrics.</p>
        </div>
      ) : (
        <>
          {/* ── KPI Cards ── */}
          <div className={styles.metricsRow}>
            <div className={styles.metricCard}>
              <div className={styles.metricLabel}>
                <Users size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                User Adoption
              </div>
              <div className={styles.metricValue} style={{ color: 'var(--primary)' }}>
                {m.userAdoption}%
              </div>
            </div>
            <div className={styles.metricCard}>
              <div className={styles.metricLabel}>
                <BarChart3 size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Feature Usage
              </div>
              <div className={styles.metricValue} style={{ color: 'var(--cyan)' }}>
                {m.featureUsage}%
              </div>
            </div>
            <div className={styles.metricCard}>
              <div className={styles.metricLabel}>
                <Star size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Satisfaction
              </div>
              <div className={styles.metricValue} style={{ color: 'var(--accent-emerald)' }}>
                {m.userSatisfaction}%
              </div>
            </div>
          </div>

          {/* ── Charts ── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
            {/* Retention Chart */}
            <div className={styles.card} style={{ padding: 'var(--space-5)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
                User Retention
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={m.retentionData}>
                  <defs>
                    <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e1e30" />
                  <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#11111b',
                      border: '1px solid #2a2a3e',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={2} fill="url(#retGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Adoption Chart */}
            <div className={styles.card} style={{ padding: 'var(--space-5)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
                Daily Active Users
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={m.adoptionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e1e30" />
                  <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: '#11111b',
                      border: '1px solid #2a2a3e',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="users" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Feature Usage Pie */}
          <div className={styles.card} style={{ padding: 'var(--space-5)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-base)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
              Feature Usage Distribution
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
              <ResponsiveContainer width="50%" height={220}>
                <PieChart>
                  <Pie
                    data={m.featureUsageData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="usage"
                  >
                    {m.featureUsageData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#11111b',
                      border: '1px solid #2a2a3e',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {m.featureUsageData.map((d, i) => (
                  <div key={d.feature} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-sm)' }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: PIE_COLORS[i % PIE_COLORS.length], flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{d.feature}</span>
                    <span style={{ marginLeft: 'auto', fontWeight: 600, color: 'var(--text-primary)' }}>{d.usage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      <div className={styles.btnRow} style={{ marginTop: 'var(--space-8)' }}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => navigate(`/workspace/project/${projectId}/framework/sprints`)}
        >
          ← Back
        </button>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => {
            setStageCompleted(8);
            navigate(`/workspace/project/${projectId}/framework/decision`);
          }}
        >
          Next: Product Decision →
        </button>
      </div>
    </div>
  );
}
