import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosError } from 'axios';

// --- Types ---
export interface AnalysisResult {
    score: number;
    level: 'Low' | 'Medium' | 'High';
    details: {
        dfa: {
            score: number;
            details: string[];
            meta: Record<string, any>;
        };
        two_dfa: {
            score: number;
            details: string[];
            meta: Record<string, any>;
        };
        cfg: {
            score: number;
            details: string[];
            meta: Record<string, any>;
        };
    };
    timestamp?: string;
}

export interface HistoryItem {
    id: number;
    text: string;
    score: number;
    level: string;
    timestamp: string;
}

export interface Stats {
    total_scans: number;
    high_risk_count: number;
    medium_risk_count: number;
    low_risk_count: number;
}

// --- API Client Configuration ---
const API_BASE_URL = 'http://localhost:8000/api/v1';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: API_BASE_URL,
            timeout: 10000, // 10s timeout
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    private setupInterceptors() {
        // Request Interceptor
        this.client.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('auth_token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response Interceptor
        this.client.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

                // Retry Logic
                if (error.code === 'ECONNABORTED' || (error.response && error.response.status >= 500)) {
                    if (!originalRequest._retry) {
                        originalRequest._retry = true;
                        let retries = 0;

                        while (retries < MAX_RETRIES) {
                            try {
                                await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * Math.pow(2, retries)));
                                return await this.client(originalRequest);
                            } catch (e) {
                                retries++;
                            }
                        }
                    }
                }

                // Global Error Handling
                if (error.response) {
                    switch (error.response.status) {
                        case 401:
                            // Handle Unauthorized (e.g., redirect to login)
                            console.warn('Unauthorized access. Redirecting to login...');
                            // window.location.href = '/login'; 
                            break;
                        case 403:
                            console.warn('Access forbidden.');
                            break;
                        case 404:
                            console.warn('Resource not found.');
                            break;
                        default:
                            console.error('API Error:', error.response.data);
                    }
                } else {
                    console.error('Network Error:', error.message);
                }

                return Promise.reject(error);
            }
        );
    }

    // --- Public Methods ---
    public async analyze(text: string): Promise<AnalysisResult> {
        const response = await this.client.post<AnalysisResult>('/analyze', { text });
        return response.data;
    }

    public async getHistory(limit: number = 10, skip: number = 0): Promise<HistoryItem[]> {
        const response = await this.client.get<HistoryItem[]>('/history', { params: { limit, skip } });
        return response.data;
    }

    public async getStatistics(): Promise<Stats> {
        const response = await this.client.get<Stats>('/statistics');
        return response.data;
    }
}

export const api = new ApiClient();
