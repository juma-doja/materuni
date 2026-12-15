import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Pointers zinazowekwa na AuthContext
let _getAccessToken: (() => string | null) | null = null;
let _doSilentRefresh: (() => Promise<string | null>) | null = null;

export const setTokenGetter = (fn: () => string | null) => {
  _getAccessToken = fn;
};

export const setRefreshFn = (fn: () => Promise<string | null>) => {
  _doSilentRefresh = fn;
};

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = _getAccessToken?.();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (err) => Promise.reject(err)
);

// Response interceptor — silent refresh kwa 401
type RequestWithRetry = InternalAxiosRequestConfig & { _retry?: boolean };

let isRefreshing = false;
let waitQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const flushQueue = (err: unknown, token: string | null) => {
  waitQueue.forEach(({ resolve, reject }) =>
    err ? reject(err) : resolve(token!)
  );
  waitQueue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (err: AxiosError) => {
    const orig = err.config as RequestWithRetry | undefined;
    if (!orig || err.response?.status !== 401 || orig._retry) {
      return Promise.reject(err);
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        waitQueue.push({ resolve, reject });
      }).then((token) => {
        orig.headers.Authorization = `Bearer ${token}`;
        return api(orig);
      });
    }

    orig._retry = true;
    isRefreshing = true;

    try {
      const newToken = await _doSilentRefresh?.();
      if (newToken) {
        flushQueue(null, newToken);
        orig.headers.Authorization = `Bearer ${newToken}`;
        return api(orig);
      }
      flushQueue(err, null);
      return Promise.reject(err);
    } catch (refreshErr) {
      flushQueue(refreshErr, null);
      return Promise.reject(refreshErr);
    } finally {
      isRefreshing = false;
    }
  }
);

// Auth API
export const authAPI = {
  register: (phone_number: string) =>
    api.post("/api/auth/register/", { phone_number }),

  loginRequest: (phone_number: string) =>
    api.post("/api/auth/login-request/", { phone_number }),

  verifyOTP: (phone_number: string, code: string) =>
    api.post("/api/auth/verify-otp/", { phone_number, code }),

  completeProfile: (data: {
    phone_number: string;
    full_name: string;
    region?: string;
    district?: string;
    latitude?: number;
    longitude?: number;
    preferred_language: string;
  }) => api.post("/api/auth/complete-profile/", data),

  refresh: (refresh: string) =>
    api.post("/api/auth/refresh/", { refresh }),

  logout: (refresh: string) =>
    api.post("/api/auth/logout/", { refresh }),

  switchRole: (role: string) =>
    api.post("/api/auth/switch-role/", { role }),

  addRole: (role: string, full_name: string) =>
    api.post("/api/auth/add-role/", { role, full_name }),

  me: () => api.get("/api/auth/me/"),
};

export default api;