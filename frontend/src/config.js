// Backend address. On Render, set VITE_API_URL to the backend's URL (no trailing slash).
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
