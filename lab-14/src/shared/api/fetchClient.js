import { HttpError } from './HttpError.js'
import { getToken } from '../auth/session.js'

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = {
    Accept: 'application/json',
  }

  const token = getToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    })
  } catch (error) {
    if (signal?.aborted) {
      throw error
    }
    throw new HttpError(0, 'Сервер недоступний')
  }

  if (!response.ok) {
    const contentType = response.headers.get('content-type') || ''
    const errorBody = contentType.includes('application/json')
      ? await response.json()
      : null
    throw new HttpError(
      response.status,
      errorBody?.message || `Помилка ${response.status}`,
      errorBody,
    )
  }

  return response.json()
}

export const fetchClient = {
  get(path, { signal } = {}) {
    return request(path, { method: 'GET', signal })
  },
  post(path, body, { signal } = {}) {
    return request(path, { method: 'POST', body, signal })
  },
}
