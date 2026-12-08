import { z } from 'zod'
import type { Book, SuggestionInput } from '../types'

export const GenreSchema = z.enum(['novel', 'fantasy', 'history', 'science'])

export const BookSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  year: z.number(),
  genre: GenreSchema,
})

export const SuggestionInputSchema = z.object({
  title: z.string(),
  author: z.string(),
  email: z.string(),
})

const SuggestionResponseSchema = z.object({
  id: z.string(),
})

export async function fetchBooks(signal?: AbortSignal): Promise<Book[]> {
  const response = await fetch('/api/books', { signal })
  if (!response.ok) {
    throw new Error(`Сервер відповів ${response.status}`)
  }
  const data: unknown = await response.json()
  return z.array(BookSchema).parse(data)
}

export async function sendSuggestion(
  suggestion: SuggestionInput,
): Promise<{ id: string }> {
  const input = SuggestionInputSchema.parse(suggestion)
  const response = await fetch('/api/suggestions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!response.ok) {
    throw new Error(`Сервер відповів ${response.status}`)
  }
  const data: unknown = await response.json()
  return SuggestionResponseSchema.parse(data)
}
