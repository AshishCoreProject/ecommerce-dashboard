import axios, { AxiosError } from 'axios';

const BASE_URL = 'http://localhost:4000/api/auth';

interface AuthResponse {
  accessToken?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  message?: string;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

// Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // send cookies automatically
  headers: { 'Content-Type': 'application/json' },
});

export const signupApi = async (data: SignupData): Promise<AuthResponse> => {
  try {
    const res = await api.post<AuthResponse>('/register', data);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<AuthResponse>;
    return { message: error.response?.data?.message || error.message };
  }
};

export const loginApi = async (data: LoginData): Promise<AuthResponse> => {
  try {
    const res = await api.post<AuthResponse>('/login', data);
    return res.data;
  } catch (err) {
    const error = err as AxiosError<AuthResponse>;
    return { message: error.response?.data?.message || error.message };
  }
};

export const getMeApi = async (accessToken: string): Promise<AuthResponse> => {
  try {
    const res = await api.get<AuthResponse>('/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data;
  } catch (err) {
    const error = err as AxiosError<AuthResponse>;
    return { message: error.response?.data?.message || error.message };
  }
};
