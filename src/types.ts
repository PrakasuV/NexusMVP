/* ═══════════════════════════════════════════════
   Nexus — TypeScript Interfaces
   ═══════════════════════════════════════════════ */

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Project {
  projectId: string;
  projectName: string;
  description: string;
  createdAt: string;
  ownerId: string;
}

export interface IdeaData {
  projectIdea: string;
  targetUsers: string;
  problemStatement: string;
}

export interface Assumption {
  id: string;
  text: string;
  riskType: 'Value Risk' | 'Usability Risk' | 'Technical Risk';
  createdAt: string;
}

export type FeatureStatus = 'backlog' | 'in-progress' | 'review' | 'done';
export type FeaturePriority = 'critical' | 'high' | 'medium' | 'low';

export interface Feature {
  id: string;
  title: string;
  description: string;
  priority: FeaturePriority;
  status: FeatureStatus;
  effort: number;
  risk: number;
  userValue: number;
  businessImpact: number;
  priorityScore: number;
  createdAt: string;
}

export type MvpCategory = 'must-have' | 'should-have' | 'could-have' | 'wont-have';

export interface MvpFeature extends Feature {
  mvpCategory: MvpCategory;
}

export type SprintColumn = 'backlog' | 'sprint-1' | 'sprint-2' | 'done';

export interface SprintItem {
  id: string;
  featureId: string;
  column: SprintColumn;
  order: number;
}

export interface FeedbackMetrics {
  userAdoption: number;
  featureUsage: number;
  userSatisfaction: number;
  retentionData: { week: string; value: number }[];
  adoptionData: { day: string; users: number }[];
  featureUsageData: { feature: string; usage: number }[];
}

export type ProductDecision = 'scale' | 'pivot' | 'iterate' | 'stop';

export interface DecisionResult {
  recommendation: ProductDecision;
  confidence: number;
  reasoning: string[];
}

export interface FrameworkStage {
  id: number;
  name: string;
  slug: string;
  completed: boolean;
  active: boolean;
}
