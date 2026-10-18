import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { CONFIG } from '@/constants/config';
import { storage } from '@/utils/storage';
import { ApiErrorResponse } from '@/types/api';

/**
 * Production-ready API Client with interceptors and token injection
 */
class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: CONFIG.API.BASE_URL,
      timeout: CONFIG.API.TIMEOUT_MS,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request Interceptor: Attach Auth Token
    this.instance.interceptors.request.use(
      async (config: InternalAxiosRequestConfig) => {
        const token = await storage.get<string>(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response Interceptor: Error handling & normalization
    this.instance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError<ApiErrorResponse>) => {
        const status = error.response?.status;

        if (status === 401) {
          // Token expired or invalid: handle session logout or refresh
          await storage.remove(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
          // Could emit event or notify auth store
        }

        const normalizedError: ApiErrorResponse = {
          success: false,
          message:
            error.response?.data?.message ||
            error.message ||
            'An unexpected error occurred. Please try again.',
          statusCode: status,
          errors: error.response?.data?.errors,
        };

        return Promise.reject(normalizedError);
      }
    );
  }

  public get<T>(url: string, params?: Record<string, unknown>) {
    return this.instance.get<T>(url, { params }).then((res) => res.data);
  }

  public post<T>(url: string, data?: unknown) {
    return this.instance.post<T>(url, data).then((res) => res.data);
  }

  public put<T>(url: string, data?: unknown) {
    return this.instance.put<T>(url, data).then((res) => res.data);
  }

  public patch<T>(url: string, data?: unknown) {
    return this.instance.patch<T>(url, data).then((res) => res.data);
  }

  public delete<T>(url: string) {
    return this.instance.delete<T>(url).then((res) => res.data);
  }
}

export const apiClient = new ApiClient();
