import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Your Spring Boot backend
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request Interceptor - Add JWT token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log('🚀 API Request:', config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error('🚫 API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response Interceptor - Handle 401, errors globally
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Success:', response.config.url, response.status)
    return response
  },
  async (error) => {
    console.error('❌ API Error:', error.response?.status, error.response?.data)

    // Handle 401 - Token expired
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
      return Promise.reject(new Error('Session expired. Please login again.'))
    }

    // Handle 404 - Backend endpoint missing
    if (error.response?.status === 404) {
      console.warn('⚠️ Backend endpoint not found:', error.config.url)
    }

    return Promise.reject(error)
  }
)

export default api
