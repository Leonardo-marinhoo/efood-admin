import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  prepareHeaders: (headers, { endpoint }) => {
    const token = localStorage.getItem('token');
    console.log('Current token:', token);
    
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
      console.log('Headers after setting Authorization:', Object.fromEntries(headers.entries()));
    } else {
      console.warn('No token found in localStorage');
    }
    
    // Don't set Content-Type for multipart/form-data requests
    // The browser will set it automatically with the correct boundary
    if (!(endpoint === 'addProductImages' || endpoint === 'createProduct' || endpoint === 'updateProduct' || endpoint === 'createCategory' || endpoint === 'updateCategory')) {
      headers.set('Content-Type', 'application/json');
    }

    // Add CORS headers
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    headers.set('Accept', 'application/json');
    return headers;
  },
  validateStatus: (response) => {
    if (response.status === 401) {
      console.log('Received 401 response, clearing token and redirecting to login');
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return response.status >= 200 && response.status < 300;
  }
}); 