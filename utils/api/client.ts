import axios, { AxiosError, type InternalAxiosRequestConfig, type AxiosResponse } from 'axios'
import { ApiError } from './error'

let accessToken: string | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

export function getAccessToken(): string | null {
  return accessToken
}

export function clearAccessToken() {
  accessToken = null
}

// Nuxt'ta useRuntimeConfig() sadece composable/plugin içinde çağrılabilir.
// baseURL'yi build-time sabit olarak bırakıyoruz; dev'de nuxt.config.ts proxy yönlendirir.
const baseURL = '/api/v1'

export const apiClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = accessToken
  const isRefreshRequest = config.url?.includes('/auth/tokens')
  if (token && !isRefreshRequest) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let isRefreshing = false
interface FailedRequest {
  resolve: (token: string) => void
  reject: (error: unknown) => void
}
let failedQueue: FailedRequest[] = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(p => error ? p.reject(error) : p.resolve(token!))
  failedQueue = []
}

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    if (!original) return Promise.reject(_normalizeError(error))

    const is401 = error.response?.status === 401
    const isAuthRequest = original.url?.includes('/sessions') || original.url?.includes('/tokens')

    if (!is401 || isAuthRequest || original._retry) {
      return Promise.reject(_normalizeError(error))
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      })
        .then(token => {
          original.headers.Authorization = `Bearer ${token}`
          return apiClient(original)
        })
        .catch(err => Promise.reject(err))
    }

    original._retry = true
    isRefreshing = true

    try {
      const { data } = await apiClient.post('/auth/tokens', {})
      const newToken = data.data.access_token
      setAccessToken(newToken)
      processQueue(null, newToken)
      original.headers.Authorization = `Bearer ${newToken}`
      return apiClient(original)
    } catch (refreshError: unknown) {
      processQueue(refreshError, null)
      clearAccessToken()
      // SSR'da window mevcut değil, sadece client-side dispatch et
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('axonode:session-expired'))
      }
      return Promise.reject(_normalizeError(refreshError as AxiosError))
    } finally {
      isRefreshing = false
    }
  }
)

const _normalizeError = (err: AxiosError | unknown): ApiError => {
  if (err instanceof ApiError) return err

  const axiosErr = err as AxiosError
  const response = axiosErr.response
  const data = (response?.data as any)?.error

  return new ApiError(
    data?.code || 'UNKNOWN_ERROR',
    data?.message || axiosErr.message || 'An unexpected error occurred.',
    response?.status || 500,
    data?.details || []
  )
}
