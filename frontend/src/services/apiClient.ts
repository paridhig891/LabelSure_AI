/**
 * LabelSure AI - Production HTTP API Client
 * Connects to Spring Boot REST backend with JWT Bearer authentication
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

const TOKEN_STORAGE_KEY = 'labelsure_jwt_v2';

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
    this.token = localStorage.getItem(TOKEN_STORAGE_KEY);
  }

  public setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }

  public getToken(): string | null {
    return this.token || localStorage.getItem(TOKEN_STORAGE_KEY);
  }

  public getBaseUrl(): string {
    return this.baseUrl;
  }

  public setBaseUrl(url: string) {
    this.baseUrl = url;
  }

  public async checkHealth(): Promise<{ online: boolean; latencyMs: number; url: string; details?: any }> {
    const start = performance.now();
    try {
      const response = await fetch(`${this.baseUrl}/health`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(3000)
      });
      const latencyMs = Math.round(performance.now() - start);
      const json = response.ok ? await response.json() : null;
      return { online: response.ok, latencyMs, url: this.baseUrl, details: json?.data };
    } catch {
      const latencyMs = Math.round(performance.now() - start);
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
    const activeToken = this.getToken();
    if (activeToken) {
      headers['Authorization'] = `Bearer ${activeToken}`;
    }
    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const text = await response.text();
    let json: any = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }

    if (!response.ok) {
      throw {
        status: response.status,
        message: json?.error || json?.message || `HTTP ${response.status}: ${response.statusText}`,
        details: json
      } as ApiError;
    }

    if (json && json.success === false) {
      throw {
        status: response.status,
        message: json.error || 'Request failed',
        details: json
      } as ApiError;
    }

    return json && json.data !== undefined ? json.data : json;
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
    return this.handleResponse<T>(response);
  }

  public async post<T>(endpoint: string, body?: any): Promise<T> {
    const isFormData = body instanceof FormData;
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(isFormData),
      body: isFormData ? body : JSON.stringify(body)
    });
    return this.handleResponse<T>(response);
  }

  public async put<T>(endpoint: string, body?: any): Promise<T> {
    const isFormData = body instanceof FormData;
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(isFormData),
      body: isFormData ? body : JSON.stringify(body)
    });
    return this.handleResponse<T>(response);
  }

  public async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders()
    });
    return this.handleResponse<T>(response);
  }

  public async downloadPdf(endpoint: string, filename: string): Promise<void> {
    const headers: Record<string, string> = {};
    const activeToken = this.getToken();
    if (activeToken) {
      headers['Authorization'] = `Bearer ${activeToken}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'GET',
      headers
    });

    if (!response.ok) {
      throw {
        status: response.status,
        message: `Failed to download PDF (HTTP ${response.status})`
      } as ApiError;
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }
}

export const apiClient = new ApiClient();
