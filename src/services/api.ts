import axios, { AxiosInstance, AxiosResponse } from 'axios';
import {
  User,
  LoginCredentials,
  AuthTokens,
  ApiResponse,
  PaginatedResponse,
  ApiUsageLog,
  CostTracker,
  SubscriptionPlan,
  UserSubscription,
  PaymentTransaction,
  CreationProject,
  ContentBlock,
  DashboardStats,
  ModelAnalytics,
  UsageAnalytics,
  CreateProjectData,
  ApiTestRequest,
  ExportRequest
} from '../types';

class ApiService {
  private client: AxiosInstance;
  private baseURL: string = 'http://localhost:8001/api/v1';

  constructor() {
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = localStorage.getItem('refresh_token');
            if (refreshToken) {
              const response = await this.refreshToken(refreshToken);
              localStorage.setItem('access_token', response.access);

              // Retry the original request with new token
              originalRequest.headers.Authorization = `Bearer ${response.access}`;
              return this.client(originalRequest);
            }
          } catch (refreshError) {
            // Refresh failed, logout user
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login';
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Authentication
  async login(credentials: LoginCredentials): Promise<AuthTokens> {
    const response: AxiosResponse<AuthTokens> = await this.client.post(
      '/auth/token/',
      credentials
    );
    return response.data;
  }

  async refreshToken(refresh: string): Promise<AuthTokens> {
    const response: AxiosResponse<AuthTokens> = await this.client.post(
      '/auth/token/refresh/',
      { refresh }
    );
    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response: AxiosResponse<User> = await this.client.get('/auth/user/');
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await this.client.post('/auth/logout/');
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  }

  // Users Management
  async getUsers(params?: any): Promise<PaginatedResponse<User>> {
    const response: AxiosResponse<PaginatedResponse<User>> = await this.client.get(
      '/users/',
      { params }
    );
    return response.data;
  }

  async getUser(id: number): Promise<User> {
    const response: AxiosResponse<User> = await this.client.get(`/users/${id}/`);
    return response.data;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const response: AxiosResponse<User> = await this.client.post(
      '/users/',
      userData
    );
    return response.data;
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User> {
    const response: AxiosResponse<User> = await this.client.patch(
      `/users/${id}/`,
      userData
    );
    return response.data;
  }

  async deleteUser(id: number): Promise<void> {
    await this.client.delete(`/users/${id}/`);
  }

  // API Usage & Analytics
  async getUsageLogs(params?: any): Promise<PaginatedResponse<ApiUsageLog>> {
    const response: AxiosResponse<PaginatedResponse<ApiUsageLog>> = await this.client.get(
      '/subscription/api-usage-logs/',
      { params }
    );
    return response.data;
  }

  async getCostTrackers(params?: any): Promise<PaginatedResponse<CostTracker>> {
    const response: AxiosResponse<PaginatedResponse<CostTracker>> = await this.client.get(
      '/core/cost-trackers/',
      { params }
    );
    return response.data;
  }

  async getUsageAnalytics(params?: any): Promise<UsageAnalytics[]> {
    const response: AxiosResponse<UsageAnalytics[]> = await this.client.get(
      '/analytics/usage/daily_usage/',
      { params }
    );
    return response.data;
  }

  async getModelAnalytics(params?: any): Promise<ModelAnalytics[]> {
    const response: AxiosResponse<ModelAnalytics[]> = await this.client.get(
      '/analytics/models/model_performance/',
      { params }
    );
    return response.data;
  }

  // Subscription Management
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    const response: AxiosResponse<SubscriptionPlan[]> = await this.client.get(
      '/subscription/subscription-plans/'
    );
    return response.data;
  }

  async getUserSubscriptions(params?: any): Promise<PaginatedResponse<UserSubscription>> {
    const response: AxiosResponse<PaginatedResponse<UserSubscription>> = await this.client.get(
      '/subscription/user-subscriptions/',
      { params }
    );
    return response.data;
  }

  async createUserSubscription(data: any): Promise<UserSubscription> {
    const response: AxiosResponse<UserSubscription> = await this.client.post(
      '/subscription/user-subscriptions/',
      data
    );
    return response.data;
  }

  async updateUserSubscription(id: number, data: any): Promise<UserSubscription> {
    const response: AxiosResponse<UserSubscription> = await this.client.patch(
      `/subscription/user-subscriptions/${id}/`,
      data
    );
    return response.data;
  }

  async cancelSubscription(id: number): Promise<UserSubscription> {
    const response: AxiosResponse<UserSubscription> = await this.client.post(
      `/subscription/user-subscriptions/${id}/cancel/`
    );
    return response.data;
  }

  // Payment Transactions
  async getPaymentTransactions(params?: any): Promise<PaginatedResponse<PaymentTransaction>> {
    const response: AxiosResponse<PaginatedResponse<PaymentTransaction>> = await this.client.get(
      '/subscription/payment-transactions/',
      { params }
    );
    return response.data;
  }

  // Content Creation Projects
  async getProjects(params?: any): Promise<PaginatedResponse<CreationProject>> {
    const response: AxiosResponse<PaginatedResponse<CreationProject>> = await this.client.get(
      '/creation/projects/',
      { params }
    );
    return response.data;
  }

  async getProject(id: number): Promise<CreationProject> {
    const response: AxiosResponse<CreationProject> = await this.client.get(
      `/creation/projects/${id}/`
    );
    return response.data;
  }

  async createProject(data: CreateProjectData): Promise<CreationProject> {
    const response: AxiosResponse<CreationProject> = await this.client.post(
      '/creation/projects/',
      data
    );
    return response.data;
  }

  async updateProject(id: number, data: Partial<CreationProject>): Promise<CreationProject> {
    const response: AxiosResponse<CreationProject> = await this.client.patch(
      `/creation/projects/${id}/`,
      data
    );
    return response.data;
  }

  async deleteProject(id: number): Promise<void> {
    await this.client.delete(`/creation/projects/${id}/`);
  }

  async generateProject(id: number): Promise<CreationProject> {
    const response: AxiosResponse<CreationProject> = await this.client.post(
      `/creation/projects/${id}/generate/`
    );
    return response.data;
  }

  async getProjectProgress(id: number): Promise<any> {
    const response: AxiosResponse = await this.client.get(
      `/creation/projects/${id}/progress/`
    );
    return response.data;
  }

  // Content Blocks
  async getContentBlocks(projectId: number, params?: any): Promise<PaginatedResponse<ContentBlock>> {
    const response: AxiosResponse<PaginatedResponse<ContentBlock>> = await this.client.get(
      `/creation/content-blocks/`,
      { params: { ...params, project: projectId } }
    );
    return response.data;
  }

  async createContentBlock(data: Partial<ContentBlock>): Promise<ContentBlock> {
    const response: AxiosResponse<ContentBlock> = await this.client.post(
      '/creation/content-blocks/',
      data
    );
    return response.data;
  }

  // API Testing
  async testApiRequest(data: ApiTestRequest): Promise<any> {
    const response: AxiosResponse = await this.client.post(
      '/chat/completions/',
      data
    );
    return response.data;
  }

  async searchModels(query: string): Promise<any[]> {
    const response: AxiosResponse = await this.client.get(
      '/models/',
      { params: { search: query } }
    );
    return response.data;
  }

  // Document Export
  async exportProject(projectId: number, data: ExportRequest): Promise<Blob> {
    const response: AxiosResponse<Blob> = await this.client.post(
      `/creation/projects/${projectId}/export/`,
      data,
      { responseType: 'blob' }
    );
    return response.data;
  }

  async getExportFormats(): Promise<string[]> {
    const response: AxiosResponse<{ supported_formats: string[] }> = await this.client.get(
      '/creation/export/formats/'
    );
    return response.data.supported_formats;
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    const response: AxiosResponse<DashboardStats> = await this.client.get(
      '/analytics/dashboard/stats/'
    );
    return response.data;
  }

  // Templates
  async getPresentationTemplates(params?: any): Promise<PaginatedResponse<any>> {
    const response: AxiosResponse<PaginatedResponse<any>> = await this.client.get(
      '/creation/presentation-templates/',
      { params }
    );
    return response.data;
  }

  async getDocumentTemplates(params?: any): Promise<PaginatedResponse<any>> {
    const response: AxiosResponse<PaginatedResponse<any>> = await this.client.get(
      '/creation/document-templates/',
      { params }
    );
    return response.data;
  }

  async getSpreadsheetTemplates(params?: any): Promise<PaginatedResponse<any>> {
    const response: AxiosResponse<PaginatedResponse<any>> = await this.client.get(
      '/creation/spreadsheet-templates/',
      { params }
    );
    return response.data;
  }

  // Utility methods
  setTokens(tokens: AuthTokens): void {
    localStorage.setItem('access_token', tokens.access);
    localStorage.setItem('refresh_token', tokens.refresh);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  clearTokens(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }
}

export const apiService = new ApiService();
export default apiService;