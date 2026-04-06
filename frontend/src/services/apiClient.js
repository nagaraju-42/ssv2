
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

// Global request interceptor — attach auth token if stored
apiClient.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(window.localStorage.getItem('pastry-point-user') || 'null')
    if (user?.token) config.headers['Authorization'] = `Bearer ${user.token}`
  } catch { /* ignore */ }
  return config
})
