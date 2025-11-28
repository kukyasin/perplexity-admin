// API Response Types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// User & Auth Types
export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_active: boolean;
  date_joined: string;
  last_login: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface UserProfile {
  user: User;
  api_key: string | null;
  is_api_user: boolean;
  daily_quota: number;
  monthly_quota: number;
  timezone: string;
}

// API Usage & Cost Tracking
export interface ApiUsageLog {
  id: string;
  user: number;
  model: string;
  request_type: string;
  status_code: number;
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  total_cost: string;
  response_time_ms: number;
  created_at: string;
}

export interface CostTracker {
  id: number;
  user: number;
  daily_requests: number;
  daily_tokens: number;
  daily_cost: string;
  monthly_requests: number;
  monthly_tokens: number;
  monthly_cost: string;
  total_cost: string;
}

// Subscription Types
export interface SubscriptionPlan {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  currency: string;
  billing_cycle: string;
  features: string[];
  daily_request_limit: number;
  monthly_request_limit: number;
  included_tokens: number;
  is_active: boolean;
  created_at: string;
}

export interface UserSubscription {
  id: number;
  user: number;
  plan: SubscriptionPlan;
  status: string;
  current_period_start: string;
  current_period_end: string;
  trial_end: string | null;
  cancel_at_period_end: boolean;
  created_at: string;
}

export interface PaymentTransaction {
  id: number;
  user: number;
  subscription: UserSubscription;
  amount: string;
  currency: string;
  status: string;
  payment_method: string;
  stripe_payment_intent_id: string | null;
  error_message: string | null;
  created_at: string;
}

// Creation Project Types
export interface CreationProject {
  id: number;
  user: number;
  title: string;
  project_type: string;
  topic: string;
  description: string;
  status: string;
  progress_percentage: number;
  ai_model: string;
  configuration: Record<string, any>;
  output_files: string[];
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface ContentBlock {
  id: number;
  project: number;
  block_type: string;
  content: string;
  order: number;
  slide_number: number | null;
  section: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface PresentationTemplate {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  slide_structure: any;
  color_scheme: string;
  layout_config: any;
  usage_count: number;
  is_premium: boolean;
  created_at: string;
  is_active: boolean;
}

// Analytics Types
export interface UsageAnalytics {
  date: string;
  total_requests: number;
  total_tokens: number;
  total_cost: string;
  unique_users: number;
}

export interface ModelAnalytics {
  model: string;
  total_requests: number;
  total_tokens: number;
  avg_cost: string;
  avg_response_time: number;
  success_rate: number;
}

// System Configuration
export interface SystemConfig {
  key: string;
  value: string;
  description: string;
  data_type: string;
  is_active: boolean;
}

// Dashboard Stats
export interface DashboardStats {
  total_users: number;
  active_subscriptions: number;
  total_requests_today: number;
  total_revenue_month: string;
  top_models: ModelAnalytics[];
  recent_usage: UsageAnalytics[];
}

// Form Types
export interface CreateProjectData {
  title: string;
  project_type: string;
  topic: string;
  description?: string;
  ai_model: string;
  template_id?: number;
  target_audience?: string;
  tone?: string;
  pages_count?: string;
  include_images?: boolean;
  include_charts?: boolean;
  include_citations?: boolean;
  web_research?: boolean;
  custom_instructions?: string;
}

export interface ApiTestRequest {
  model: string;
  messages: Array<{
    role: string;
    content: string;
  }>;
  max_tokens?: number;
  temperature?: number;
  stream?: boolean;
}

export interface ExportRequest {
  format: 'docx' | 'xlsx' | 'pdf';
  include_metadata?: boolean;
  include_toc?: boolean;
  block_types?: string[];
  max_blocks?: number;
}

// Navigation Types
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children?: NavItem[];
  badge?: string | number;
}

// Filter & Search Types
export interface SearchFilters {
  query?: string;
  model?: string;
  status?: string;
  date_from?: string;
  date_to?: string;
  user?: string;
}

export interface PaginationParams {
  page?: number;
  page_size?: number;
  ordering?: string;
}