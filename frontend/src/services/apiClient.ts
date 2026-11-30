/**
 * LabelSure AI - Standard Production HTTP API Client
 * Configured for backend REST service connection with token authentication
 */

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  timestamp: string;
}

export interface ApiError {
  status: number;
  message: string;
  details?: any;
}

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;
  private isBackendAvailable: boolean | null = null;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
    this.token = localStorage.getItem('labelsure_token') || 'demo_officer_token_mp412';
  }

  public setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('labelsure_token', token);
    } else {
      localStorage.removeItem('labelsure_token');
    }
  }

  public getToken(): string | null {
    return this.token;
  }

  public getBaseUrl(): string {
    return this.baseUrl;
  }

  public setBaseUrl(url: string) {
    this.baseUrl = url;
    this.isBackendAvailable = null;
  }

  public async checkHealth(): Promise<{ online: boolean; latencyMs: number; url: string }> {
    const start = performance.now();
    try {
      const response = await fetch(`${this.baseUrl}/health`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(2000)
      });
      const latencyMs = Math.round(performance.now() - start);
      const online = response.ok;
      this.isBackendAvailable = online;
      return { online, latencyMs, url: this.baseUrl };
    } catch {
      const latencyMs = Math.round(performance.now() - start);
      this.isBackendAvailable = false;
      return { online: false, latencyMs, url: this.baseUrl };
    }
  }

  private getHeaders(isFormData = false): HeadersInit {
    const headers: Record<string, string> = {
      Accept: 'application/json'
    };
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  }

  public async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') {
          url.searchParams.append(k, v);
        }
      });
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: this.getHeaders()
    });

    if (!response.ok) {
      throw {
        status: response.status,
        message: `HTTP ${response.status}: ${response.statusText}`
      } as ApiError;
    }

    const json = await response.json();
    return json.data !== undefined ? json.data : json;
  }

  public async post<T>(endpoint: string, body?: any): Promise<T> {
    const isFormData = body instanceof FormData;
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(isFormData),
      body: isFormData ? body : JSON.stringify(body)
    });

    if (!response.ok) {
      throw {
        status: response.status,
        message: `HTTP ${response.status}: ${response.statusText}`
      } as ApiError;
    }

    const json = await response.json();
    return json.data !== undefined ? json.data : json;
  }

  public async put<T>(endpoint: string, body?: any): Promise<T> {
    const isFormData = body instanceof FormData;
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(isFormData),
      body: isFormData ? body : JSON.stringify(body)
    });

    if (!response.ok) {
      throw {
        status: response.status,
        message: `HTTP ${response.status}: ${response.statusText}`
      } as ApiError;
    }

    const json = await response.json();
    return json.data !== undefined ? json.data : json;
  }

  public async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    });

    if (!response.ok) {
      throw {
        status: response.status,
        message: `HTTP ${response.status}: ${response.statusText}`
      } as ApiError;
    }

    const json = await response.json();
    return json.data !== undefined ? json.data : json;
  }
}

export const apiClient = new ApiClient();

