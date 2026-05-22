// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const API_ENDPOINTS = {
  AUTH_LOGIN: `${API_BASE_URL}/api/auth/login`,
  AUTH_REGISTER: `${API_BASE_URL}/api/auth/register`,
};

export interface AuthResponse {
  token: string;
  userId: string;
  username: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  USER_ID: "user_id",
  USERNAME: "username",
};


export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await fetch(API_ENDPOINTS.AUTH_LOGIN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Login failed");
  }

  return response.json();
}


export async function register(
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(API_ENDPOINTS.AUTH_REGISTER, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Registration failed");
  }

  return response.json();
}


export function saveAuthData(data: AuthResponse): void {
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
  localStorage.setItem(STORAGE_KEYS.USER_ID, data.userId);
  localStorage.setItem(STORAGE_KEYS.USERNAME, data.username);
}


export function getAuthData() {
  return {
    token: localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
    userId: localStorage.getItem(STORAGE_KEYS.USER_ID),
    username: localStorage.getItem(STORAGE_KEYS.USERNAME),
  };
}


export function clearAuthData(): void {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER_ID);
  localStorage.removeItem(STORAGE_KEYS.USERNAME);
}


export function isUserAuthenticated(): boolean {
  return !!localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
}

// Dashboard API Types
export interface UserVersionStatsDTO {
  nrVersions: number;
  nrInferences: number;
  map50BestValue: number | null;
  map50BestVersionName: string | null;
  fpsBestValue: number | null;
  fpsBestVersionName: string | null;
}

export interface VersionStatsDTO {
  id: string;
  user_id: string;
  name: string;
  architecture: string;
  backbone: string;
  nrParameters: number | null;
  inputSize: string | null;
  trainingDataset: string | null;
  epochs: number | null;
  batchSize: number | null;
  technicalInfo: string | null;
  map50Best: number | null;
  nrInferences: number;
  map50Avg: number | null;
  FPSAvg: number | null;
  precisionAvg: number | null;
  created_at: string; // ISO datetime string
}

export interface VersionFullDTO {
  id: string;
  user_id: string;
  name: string;
  username: string;
  architecture: string;
  backbone: string;
  nrParameters: number | null;
  inputSize: string | null;
  trainingDataset: string | null;
  epochs: number | null;
  batchSize: number | null;
  technicalInfo: string | null;
  map50Best: number | null;
  nrInferences: number;
  created_at: string; // ISO datetime string
}

export interface InferenceFullDTO {
  id: string;
  version_id: string;
  versionName: string;
  username: string;
  user_id: string;
  inferenceInput: string;
  map50: number | null;
  map50_95: number | null;
  fps: number | null;
  precision: number | null;
  recall: number | null;
  inferenceTime: number | null;
  observations: string | null;
  created_at: string; // ISO datetime string
}

export interface InferenceUI {
  version: string;
  map50: number;
  map5095: number;
  fps: number;
  precision: number;
  recall: number;
  inferenceTime: number;
  observations?: string;
}


export async function fetchUserVersionStats(userId: string): Promise<UserVersionStatsDTO> {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  console.log("fetchUserVersionStats: token present =", !!token);
  
  const response = await fetch(`${API_BASE_URL}/api/versions/user/${userId}/stats`, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error("fetchUserVersionStats error:", response.status, errorData);
    throw new Error(`Failed to fetch user version stats: ${response.status} ${errorData}`);
  }

  return response.json();
}


export async function fetchVersionsStats(userId: string): Promise<VersionStatsDTO[]> {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  console.log("fetchVersionsStats: token present =", !!token);
  
  const response = await fetch(`${API_BASE_URL}/api/versions/user/${userId}/versions-stats`, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error("fetchVersionsStats error:", response.status, errorData);
    throw new Error(`Failed to fetch versions stats: ${response.status} ${errorData}`);
  }

  return response.json();
}


export async function fetchVersions(userId: string): Promise<VersionFullDTO[]> {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  console.log("fetchVersions: token present =", !!token);
  
  const response = await fetch(`${API_BASE_URL}/api/versions/user/${userId}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error("fetchVersions error:", response.status, errorData);
    throw new Error(`Failed to fetch versions: ${response.status} ${errorData}`);
  }

  return response.json();
}


export async function fetchInferences(userId: string): Promise<InferenceFullDTO[]> {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  console.log("fetchInferences: token present =", !!token);
  
  const response = await fetch(`${API_BASE_URL}/api/inferences/user/${userId}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error("fetchInferences error:", response.status, errorData);
    throw new Error(`Failed to fetch inferences: ${response.status} ${errorData}`);
  }

  return response.json();
}


export async function fetchAllVersions(): Promise<VersionFullDTO[]> {
  const response = await fetch(`${API_BASE_URL}/api/versions`);
  if (!response.ok) throw new Error("Failed to fetch all versions");
  return response.json();
}

export async function fetchAllInferences(): Promise<InferenceFullDTO[]> {
  const response = await fetch(`${API_BASE_URL}/api/inferences`);
  if (!response.ok) throw new Error("Failed to fetch all inferences");
  return response.json();
}


export async function fetchGlobalStats(): Promise<UserVersionStatsDTO> {
  const response = await fetch(`${API_BASE_URL}/api/versions/stats`);
  if (!response.ok) {
    throw new Error("Failed to fetch global stats");
  }
  return response.json();
}


export async function fetchAllVersionsStats(): Promise<VersionStatsDTO[]> {
  const response = await fetch(`${API_BASE_URL}/api/versions/versions-stats`);
  if (!response.ok) throw new Error("Failed to fetch all versions stats");
  return response.json();
}


export interface CreateInferenceRequest {
  versionId: string;
  inferenceInput: string;
  map50?: number;
  map50_95?: number;
  fps?: number;
  precision?: number;
  recall?: number;
  inferenceTime?: number;
  observations?: string;
}

export async function createInference(
  data: CreateInferenceRequest
) {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

  const response = await fetch(`${API_BASE_URL}/api/inferences`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Failed to create inference: ${err}`);
  }

  return response.json();
}

export interface CreateVersionRequest {
  userId: string;
  name: string;
  architecture: string;
  backbone: string;
  nrParameters?: number;
  inputSize?: string;
  trainingDataset?: string;
  epochs?: number;
  batchSize?: number;
  technicalInfo?: string;
}

export async function createVersion(data: CreateVersionRequest) {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

  const response = await fetch(`${API_BASE_URL}/api/versions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Failed to create version: ${err}`);
  }

  return response.json();
}


export interface AIAnalysisRequest {
  map50?: number;
  map50_95?: number;
  fps?: number;
  precision?: number;
  recall?: number;
  inferenceTime?: number;
  observations?: string;
}

export async function generateAIAnalysis(
  data: AIAnalysisRequest
): Promise<string> {

  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);

  const response = await fetch(`${API_BASE_URL}/api/ai/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to generate AI analysis");
  }

  return response.text();
}