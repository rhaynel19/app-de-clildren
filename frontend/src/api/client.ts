const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export interface ParentUser {
  id: number;
  full_name: string;
  email: string;
  plan_code: 'free' | 'plus' | 'family';
  is_demo: boolean;
  created_at: string;
}

export interface ChildProfile {
  id: number;
  parent_id: number;
  nickname: string;
  age_years: 1 | 2 | 3 | 4 | 5;
  level: 1 | 2 | 3;
  avatar_id: string;
  favorite_color: string;
  stars_count: number;
  audio_enabled: boolean;
  narration_speed: 'slow' | 'normal';
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  parent: ParentUser;
}

export interface VocabularyCategory {
  id: string;
  name: string;
  color: string;
  bg: string;
  icon: string;
}

export interface VocabularyWord {
  id: string;
  word: string;
  syllables: string;
  category: string;
  level: number;
  is_free: boolean;
  locked: boolean;
  phrase: string;
  sound_hint: string;
  accent_color: string;
  illustration_key: string;
}

export interface LanguageOption {
  id: string;
  label: string;
  illustration_key: string;
}

export interface LanguageActivity {
  id: string;
  type: string;
  title: string;
  level: number;
  is_free: boolean;
  locked: boolean;
  instruction: string;
  prompt_text: string;
  options?: LanguageOption[];
  expected?: string;
  target_illustration?: string;
  scene_illustrations?: string[];
  word_tiles?: string[];
  expected_sequence?: string[];
  story_steps?: { text: string; illustration_key: string }[];
  feedback_success: string;
  feedback_retry: string;
}

export interface LogicGame {
  id: string;
  kind: 'memory' | 'association' | 'classification' | 'puzzle' | 'sequence' | 'difference';
  title: string;
  level: number;
  is_free: boolean;
  locked: boolean;
  instruction: string;
  pairs?: { id: string; label: string }[];
  connections?: { left: { id: string; label: string }; right: { id: string; label: string } }[];
  buckets?: { id: string; label: string }[];
  items?: { id: string; label: string; bucket?: string; is_different?: boolean }[];
  pieces?: { order: number; label: string; illustration_key: string }[];
  pattern?: string[];
  pattern_labels?: string[];
  options?: { id: string; label: string }[];
  expected?: string;
  feedback_success: string;
}

export interface EmotionCard {
  id: string;
  emotion: string;
  color: string;
  bg: string;
  level: number;
  is_free: boolean;
  locked: boolean;
  description: string;
  body_clue: string;
  tito_tip: string;
}

export interface EmotionActivity {
  id: string;
  kind: string;
  title: string;
  level: number;
  is_free: boolean;
  locked: boolean;
  scenario: string;
  options: { id: string; label: string }[];
  expected: string;
  feedback_success: string;
  feedback_retry: string;
}

export interface LibraryItem {
  id: string;
  module: string;
  module_label: string;
  title: string;
  category: string;
  level: number;
  is_free: boolean;
  locked: boolean;
  route: string;
  count_label: string;
}

export interface DashboardData {
  child: {
    id: number;
    nickname: string;
    age_years: number;
    level: number;
    stars_count: number;
  };
  summary: {
    total_activities: number;
    total_minutes: number;
    words_practiced_count: number;
    badges_unlocked_count: number;
    active_days_last_7: number;
  };
  modules_breakdown: { module: string; label: string; count: number }[];
  categories_worked: { category: string; interactions: number }[];
  weekly_frequency: { day: string; date: string; activities: number }[];
  skills_stimulated: { skill: string; level_note: string; sessions: number }[];
  offline_recommendations: { title: string; area: string; duration: string; description: string }[];
  recent_activities: {
    id: number;
    module: string;
    activity_id: string;
    activity_title: string;
    category: string;
    level: number;
    stars_earned: number;
    duration_seconds: number;
    completed_at: string;
  }[];
  words_practiced: {
    word_id: string;
    word_text: string;
    category: string;
    times_practiced: number;
    last_practiced_at: string;
  }[];
  ethical_notice: string;
}

export interface RewardsData {
  child_id: number;
  nickname: string;
  stars_count: number;
  unlocked_count: number;
  total_badges: number;
  badges: {
    badge_code: string;
    title: string;
    description: string;
    unlocked: boolean;
    unlocked_at: string | null;
  }[];
  message: string;
}

export interface PlanInfo {
  code: 'free' | 'plus' | 'family';
  name: string;
  price_dop: number;
  billing_label: string;
  tagline: string;
  max_profiles: number;
  popular?: boolean;
  features: string[];
}

class ApiClient {
  private token: string | null = localStorage.getItem('tp_token');

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('tp_token', token);
    } else {
      localStorage.removeItem('tp_token');
    }
  }

  getToken(): string | null {
    return this.token;
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const headers = new Headers(init.headers);
    if (!headers.has('Content-Type') && init.body) {
      headers.set('Content-Type', 'application/json');
    }
    if (this.token) {
      headers.set('Authorization', `Bearer ${this.token}`);
    }
    const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) {
      throw new Error(data.detail || 'Ocurrió un error al comunicarse con el servidor.');
    }
    return data as T;
  }

  register(payload: { full_name: string; email: string; password: string; parental_pin: string }) {
    return this.request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  login(payload: { email: string; password: string }) {
    return this.request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  demoLogin() {
    return this.request<AuthResponse>('/api/auth/demo', { method: 'POST' });
  }

  getMe() {
    return this.request<ParentUser>('/api/auth/me');
  }

  verifyPin(pin: string) {
    return this.request<{ verified: boolean }>('/api/auth/verify-pin', {
      method: 'POST',
      body: JSON.stringify({ pin }),
    });
  }

  updatePin(current_pin: string, new_pin: string) {
    return this.request<{ updated: boolean; message: string }>('/api/auth/pin', {
      method: 'PUT',
      body: JSON.stringify({ current_pin, new_pin }),
    });
  }

  deleteAccount(pin: string) {
    return this.request<{ deleted: boolean; message: string }>('/api/auth/account', {
      method: 'DELETE',
      body: JSON.stringify({ pin }),
    });
  }

  getProfiles() {
    return this.request<ChildProfile[]>('/api/profiles');
  }

  createProfile(payload: { nickname: string; age_years: number; avatar_id: string; favorite_color: string }) {
    return this.request<ChildProfile>('/api/profiles', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  updateProfile(
    childId: number,
    payload: Partial<Pick<ChildProfile, 'nickname' | 'age_years' | 'avatar_id' | 'favorite_color' | 'audio_enabled' | 'narration_speed'>>
  ) {
    return this.request<ChildProfile>(`/api/profiles/${childId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  }

  deleteProfile(childId: number, pin: string) {
    return this.request<{ deleted: boolean; message: string }>(`/api/profiles/${childId}`, {
      method: 'DELETE',
      headers: { 'X-Parental-Pin': pin },
    });
  }

  getContentSummary() {
    return this.request<{
      counts: Record<string, number>;
      age_levels: { level: number; age_years: number; label: string; focus: string }[];
    }>('/api/content/summary');
  }

  getVocabulary(category?: string) {
    const q = category ? `?category=${encodeURIComponent(category)}` : '';
    return this.request<{ categories: VocabularyCategory[]; total: number; words: VocabularyWord[] }>(
      `/api/content/vocabulary${q}`
    );
  }

  getLanguageActivities() {
    return this.request<{ categories: { id: string; name: string }[]; total: number; activities: LanguageActivity[] }>(
      '/api/content/language'
    );
  }

  getLogicGames() {
    return this.request<{ total: number; games: LogicGame[] }>('/api/content/logic');
  }

  getEmotions() {
    return this.request<{ emotions: EmotionCard[]; activities: EmotionActivity[] }>('/api/content/emotions');
  }

  getLibrary(module?: string, level?: number) {
    const params = new URLSearchParams();
    if (module) params.set('module', module);
    if (level) params.set('level', String(level));
    const qs = params.toString();
    return this.request<{ total: number; items: LibraryItem[] }>(`/api/content/library${qs ? `?${qs}` : ''}`);
  }

  logWordPractice(payload: { child_id: number; word_id: string; word_text: string; category: string }) {
    return this.request<{ stars_count: number; times_practiced: number; new_badges: { badge_code: string; title: string }[] }>(
      '/api/progress/word',
      { method: 'POST', body: JSON.stringify(payload) }
    );
  }

  logActivityCompletion(payload: {
    child_id: number;
    module: 'vocabulary' | 'language' | 'logic' | 'emotions';
    activity_id: string;
    activity_title: string;
    category: string;
    level: number;
    stars_earned?: number;
    duration_seconds?: number;
  }) {
    return this.request<{
      stars_count: number;
      stars_earned: number;
      new_badges: { badge_code: string; title: string; description: string }[];
      tito_message: string;
    }>('/api/progress/activity', { method: 'POST', body: JSON.stringify(payload) });
  }

  getRewards(childId: number) {
    return this.request<RewardsData>(`/api/progress/${childId}/rewards`);
  }

  getDashboard(childId: number) {
    return this.request<DashboardData>(`/api/progress/${childId}/dashboard`);
  }

  getPlans() {
    return this.request<{
      current_plan: 'free' | 'plus' | 'family';
      currency: string;
      plans: PlanInfo[];
      payment_gateway_status: { mode: string; note: string };
    }>('/api/subscriptions/plans');
  }

  switchDemoPlan(plan_code: 'free' | 'plus' | 'family', pin: string) {
    return this.request<{ updated: boolean; current_plan: 'free' | 'plus' | 'family'; message: string }>(
      '/api/subscriptions/switch-demo',
      {
        method: 'POST',
        body: JSON.stringify({ plan_code, pin }),
      }
    );
  }
}

export const api = new ApiClient();
