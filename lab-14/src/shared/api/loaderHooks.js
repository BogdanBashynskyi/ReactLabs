import { useEffect, useRef } from 'react'
import { useFetcher, useLoaderData, useRevalidator } from 'react-router'

// Хуки даних вкладки React Router (§4.9). Дані сторінці вже завантажив
// loader її маршруту (loaders.js), тож хук не надсилає запитів: він читає
// те, що повернув loader, і повертає це в тому самому вигляді, що й хуки
// інших вкладок. Що повертає кожен хук, описано в useApi.js.
//
// Стартовий проєкт: заготовки, як у queryHooks.js. Кожна повертає помилку,
// тож сторінки цієї вкладки показують «Не вдалося завантажити дані» з її
// повідомленням. Поле book хука useBooking уже написано (useBookingAction
// нижче).

function useLoaderField(fieldName) {
  const loaderData = useLoaderData()
  const revalidator = useRevalidator()
  const field = loaderData?.[fieldName]

  return {
    data: field?.data,
    isPending: !field,
    isError: Boolean(field?.error),
    error: field?.error ?? null,
    refetch() {
      revalidator.revalidate()
    },
  }
}

export function useMovies() {
  return useLoaderField('movies')
}

export function useMovie() {
  return useLoaderField('movie')
}

export function useMovieSessions() {
  return useLoaderField('sessions')
}

export function useDaySessions() {
  return useLoaderField('sessions')
}

export function useTickets() {
  return useLoaderField('tickets')
}

export function useBooking() {
  const session = useLoaderField('session')
  const book = useBookingAction()
  return { session, book }
}

function useBookingAction() {
  const fetcher = useFetcher()
  const callbacks = useRef(null)

  function mutate(seats, { onSuccess, onError } = {}) {
    callbacks.current = { onSuccess, onError }
    fetcher.submit({ seats }, { method: 'post', encType: 'application/json' })
  }

  useEffect(() => {
    if (fetcher.state !== 'idle' || callbacks.current === null) return
    const { onSuccess, onError } = callbacks.current
    callbacks.current = null
    const result = fetcher.data
    if (result?.error) onError?.(result.error)
    else if (result) onSuccess?.(result.data)
  }, [fetcher.state, fetcher.data])

  // Помилка попереднього бронювання зникає, щойно надіслано наступне.
  const error = fetcher.state === 'idle' ? (fetcher.data?.error ?? null) : null
  return {
    mutate,
    isPending: fetcher.state !== 'idle',
    isError: error !== null,
    error,
  }
}
