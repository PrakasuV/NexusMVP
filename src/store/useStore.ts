/* ═══════════════════════════════════════════════
   Nexus — Zustand Store
   ═══════════════════════════════════════════════ */
import { create } from 'zustand';
import type {
  User,
  Project,
  IdeaData,
  Assumption,
  Feature,
  MvpFeature,
  SprintItem,
  FeedbackMetrics,
  DecisionResult,
  FrameworkStage,
  SprintColumn,
  MvpCategory,
} from '../types';

interface NexusState {
  /* ── Auth ── */
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: User) => void;
  logout: () => void;

  /* ── Projects ── */
  projects: Project[];
  currentProject: Project | null;
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  setCurrentProject: (project: Project | null) => void;

  /* ── Framework Stages ── */
  frameworkStages: FrameworkStage[];
  setStageCompleted: (stageId: number) => void;
  setStageActive: (stageId: number) => void;

  /* ── Idea ── */
  ideaData: IdeaData | null;
  setIdeaData: (data: IdeaData) => void;

  /* ── Assumptions ── */
  assumptions: Assumption[];
  setAssumptions: (assumptions: Assumption[]) => void;
  addAssumption: (assumption: Assumption) => void;
  removeAssumption: (id: string) => void;

  /* ── Features ── */
  features: Feature[];
  setFeatures: (features: Feature[]) => void;
  addFeature: (feature: Feature) => void;
  updateFeature: (id: string, data: Partial<Feature>) => void;
  removeFeature: (id: string) => void;

  /* ── MVP ── */
  mvpFeatures: MvpFeature[];
  setMvpFeatures: (features: MvpFeature[]) => void;

  /* ── Sprints ── */
  sprintItems: SprintItem[];
  setSprintItems: (items: SprintItem[]) => void;
  moveSprintItem: (itemId: string, toColumn: SprintColumn, newOrder: number) => void;

  /* ── Feedback ── */
  feedbackMetrics: FeedbackMetrics | null;
  setFeedbackMetrics: (metrics: FeedbackMetrics) => void;

  /* ── Decision ── */
  decisionResult: DecisionResult | null;
  setDecisionResult: (result: DecisionResult) => void;
}

const DEFAULT_STAGES: FrameworkStage[] = [
  { id: 1, name: 'Idea', slug: 'idea', completed: false, active: true },
  { id: 2, name: 'Problem', slug: 'problem', completed: false, active: false },
  { id: 3, name: 'Assumptions', slug: 'assumptions', completed: false, active: false },
  { id: 4, name: 'Features', slug: 'features', completed: false, active: false },
  { id: 5, name: 'Prioritization', slug: 'prioritization', completed: false, active: false },
  { id: 6, name: 'MVP Scope', slug: 'mvp', completed: false, active: false },
  { id: 7, name: 'Sprint Planning', slug: 'sprints', completed: false, active: false },
  { id: 8, name: 'Feedback', slug: 'feedback', completed: false, active: false },
  { id: 9, name: 'Decision', slug: 'decision', completed: false, active: false },
];

export const useNexusStore = create<NexusState>((set) => ({
  /* ── Auth ── */
  token: localStorage.getItem('nexus_token'),
  user: (() => {
    const u = localStorage.getItem('nexus_user');
    return u ? JSON.parse(u) : null;
  })(),
  isAuthenticated: !!localStorage.getItem('nexus_token'),

  setAuth: (token, user) => {
    localStorage.setItem('nexus_token', token);
    localStorage.setItem('nexus_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('nexus_token');
    localStorage.removeItem('nexus_user');
    set({ token: null, user: null, isAuthenticated: false });
  },

  /* ── Projects ── */
  projects: [],
  currentProject: null,
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((s) => ({ projects: [...s.projects, project] })),
  setCurrentProject: (project) => set({ currentProject: project }),

  /* ── Framework ── */
  frameworkStages: DEFAULT_STAGES,
  setStageCompleted: (stageId) =>
    set((s) => ({
      frameworkStages: s.frameworkStages.map((st) =>
        st.id === stageId ? { ...st, completed: true } : st
      ),
    })),
  setStageActive: (stageId) =>
    set((s) => ({
      frameworkStages: s.frameworkStages.map((st) => ({
        ...st,
        active: st.id === stageId,
      })),
    })),

  /* ── Idea ── */
  ideaData: null,
  setIdeaData: (data) => set({ ideaData: data }),

  /* ── Assumptions ── */
  assumptions: [],
  setAssumptions: (assumptions) => set({ assumptions }),
  addAssumption: (assumption) =>
    set((s) => ({ assumptions: [...s.assumptions, assumption] })),
  removeAssumption: (id) =>
    set((s) => ({ assumptions: s.assumptions.filter((a) => a.id !== id) })),

  /* ── Features ── */
  features: [],
  setFeatures: (features) => set({ features }),
  addFeature: (feature) => set((s) => ({ features: [...s.features, feature] })),
  updateFeature: (id, data) =>
    set((s) => ({
      features: s.features.map((f) => (f.id === id ? { ...f, ...data } : f)),
    })),
  removeFeature: (id) =>
    set((s) => ({ features: s.features.filter((f) => f.id !== id) })),

  /* ── MVP ── */
  mvpFeatures: [],
  setMvpFeatures: (features) => set({ mvpFeatures: features }),

  /* ── Sprints ── */
  sprintItems: [],
  setSprintItems: (items) => set({ sprintItems: items }),
  moveSprintItem: (itemId, toColumn, newOrder) =>
    set((s) => ({
      sprintItems: s.sprintItems.map((item) =>
        item.id === itemId ? { ...item, column: toColumn, order: newOrder } : item
      ),
    })),

  /* ── Feedback ── */
  feedbackMetrics: null,
  setFeedbackMetrics: (metrics) => set({ feedbackMetrics: metrics }),

  /* ── Decision ── */
  decisionResult: null,
  setDecisionResult: (result) => set({ decisionResult: result }),
}));
