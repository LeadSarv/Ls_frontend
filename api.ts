// API utility functions for making authenticated requests

// Using relative URL to go through Vite proxy (configured in vite.config.ts)
// This avoids CORS issues during development
const API_BASE_URL = '/api';

// Get stored auth token
export const getAuthToken = (): string | null => {
  return localStorage.getItem('authToken');
};

// Get token type
export const getTokenType = (): string => {
  return localStorage.getItem('tokenType') || 'Bearer';
};

// Check if token is expired
export const isTokenExpired = (): boolean => {
  const expiry = localStorage.getItem('tokenExpiry');
  if (!expiry) return true;
  return Date.now() > parseInt(expiry);
};

// Clear auth data
export const clearAuthData = (): void => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('tokenType');
  localStorage.removeItem('tokenExpiry');
};

// Make authenticated API request
export const authenticatedFetch = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> => {
  const token = getAuthToken();
  const tokenType = getTokenType();

  if (!token) {
    throw new Error('No authentication token found');
  }

  if (isTokenExpired()) {
    clearAuthData();
    throw new Error('Authentication token expired');
  }

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `${tokenType} ${token}`,
    ...options.headers,
  };

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;

  return fetch(url, {
    ...options,
    headers,
  });
};

// Login API
export const loginAPI = async (username: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  return response.json();
};

// Example: Get protected data
export const getProtectedData = async (endpoint: string) => {
  const response = await authenticatedFetch(endpoint, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
};
