import axios from 'axios'
import { HttpError } from './HttpError.js'
import { getToken } from '../auth/session.js'

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (axios.isCancel(error)) {
      throw error
    }
    if (error.response) {
      const body = error.response.data
      throw new HttpError(
        error.response.status,
        body?.message || `Помилка ${error.response.status}`,
        body,
      )
    }
    throw new HttpError(0, 'Сервер недоступний')
  },
)

export const axiosClient = {
  get(path, { signal } = {}) {
    return api.get(path, { signal })
  },
  post(path, body, { signal } = {}) {
    return api.post(path, body, { signal })
  },
}
