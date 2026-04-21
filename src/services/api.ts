/* ═══════════════════════════════════════════════
   Nexus — API Service Layer
   All backend calls are marked with TODO comments.
   Backend: Java Spring Boot
   ═══════════════════════════════════════════════ */

const API_BASE = '/api';

function getHeaders(): HeadersInit {
  const token = localStorage.getItem('nexus_token');
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // TODO BACKEND API CALL
  // Base URL: configured via environment variable
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...getHeaders(), ...options.headers },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }

  return res.json();
}

/* ════════════════ AUTH ════════════════ */

export const authApi = {
  register: (data: { name: string; email: string; password: string }) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/auth/register
    // Payload: { name, email, password }
    // Response: { token: string, user: { id, name, email, createdAt } }
    return request<{ token: string; user: any }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  login: (data: { email: string; password: string }) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/auth/login
    // Payload: { email, password }
    // Response: { token: string, user: { id, name, email, createdAt } }
    return request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  me: () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/auth/me
    // Response: { id, name, email, createdAt }
    return request<any>('/auth/me');
  },

  logout: () => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/auth/logout
    return request<void>('/auth/logout', { method: 'POST' });
  },
};

/* ════════════════ PROJECTS ════════════════ */

export const projectsApi = {
  create: (data: { projectName: string; description: string }) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/projects
    // Payload: { projectName, description }
    // Response: { projectId, projectName, description, createdAt, ownerId }
    return request<any>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  list: () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/projects
    // Response: [ { projectId, projectName, description, createdAt, ownerId } ]
    return request<any[]>('/projects');
  },

  get: (id: string) => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/projects/:id
    // Response: { projectId, projectName, description, createdAt, ownerId }
    return request<any>(`/projects/${encodeURIComponent(id)}`);
  },
};

/* ════════════════ FRAMEWORK — IDEA ════════════════ */

export const ideaApi = {
  save: (data: { projectIdea: string; targetUsers: string; problemStatement: string }) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/framework/idea
    // Payload: { projectIdea, targetUsers, problemStatement }
    return request<any>('/framework/idea', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

/* ════════════════ ASSUMPTIONS ════════════════ */

export const assumptionsApi = {
  create: (data: { text: string; riskType: string }) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/assumptions
    // Payload: { text, riskType }
    // Response: { id, text, riskType, createdAt }
    return request<any>('/assumptions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  list: () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/assumptions
    // Response: [ { id, text, riskType, createdAt } ]
    return request<any[]>('/assumptions');
  },
};

/* ════════════════ FEATURES ════════════════ */

export const featuresApi = {
  create: (data: Partial<any>) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/features
    // Payload: { title, description, priority, status, effort, risk }
    // Response: { id, title, description, priority, status, effort, risk, createdAt }
    return request<any>('/features', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  list: () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/features
    // Response: [ { id, title, description, priority, status, effort, risk, createdAt } ]
    return request<any[]>('/features');
  },

  update: (id: string, data: Partial<any>) => {
    // TODO BACKEND API CALL
    // Endpoint: PUT /api/features/:id
    // Payload: partial feature object
    return request<any>(`/features/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  remove: (id: string) => {
    // TODO BACKEND API CALL
    // Endpoint: DELETE /api/features/:id
    return request<void>(`/features/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  aiAnalyze: (data: { title: string; description: string }) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/features/ai-analyze
    // Payload: { title: string, description: string }
    // Response: { priority: 'critical'|'high'|'medium'|'low',
    //             effort: number(1-10), risk: number(1-10),
    //             userValue: number(1-10), businessImpact: number(1-10),
    //             reasoning: string }
    // Backend should call AI/LLM service (e.g. OpenAI, Gemini, Claude)
    // to evaluate the feature based on its name and description.
    return request<{
      priority: string;
      effort: number;
      risk: number;
      userValue: number;
      businessImpact: number;
      reasoning: string;
    }>('/features/ai-analyze', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

/* ════════════════ MVP ════════════════ */

export const mvpApi = {
  generate: () => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/mvp/generate
    // Response: [ { ...feature, mvpCategory: 'must-have' | 'should-have' | 'could-have' | 'wont-have' } ]
    return request<any[]>('/mvp/generate', { method: 'POST' });
  },
};

/* ════════════════ SPRINTS ════════════════ */

export const sprintsApi = {
  create: (data: any) => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/sprints
    // Payload: { items: [ { featureId, column, order } ] }
    return request<any>('/sprints', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  list: () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/sprints
    // Response: [ { id, featureId, column, order } ]
    return request<any[]>('/sprints');
  },
};

/* ════════════════ FEEDBACK ════════════════ */

export const feedbackApi = {
  get: () => {
    // TODO BACKEND API CALL
    // Endpoint: GET /api/feedback
    // Response: { userAdoption, featureUsage, userSatisfaction, retentionData, adoptionData, featureUsageData }
    return request<any>('/feedback');
  },
};

/* ════════════════ DECISION ════════════════ */

export const decisionApi = {
  generate: () => {
    // TODO BACKEND API CALL
    // Endpoint: POST /api/decision
    // Response: { recommendation: 'scale'|'pivot'|'iterate'|'stop', confidence, reasoning[] }
    return request<any>('/decision', { method: 'POST' });
  },
};
