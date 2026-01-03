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

// Generic function to handle API responses
export const handleApiResponse = async (response: Response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || 'API request failed');
  }

  if (data.success === false) {
    throw new Error(data.message || 'API request failed');
  }

  return data.data || data;
};
