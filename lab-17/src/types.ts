import type { z } from 'zod'
import type {
  BookSchema,
  GenreSchema,
  SuggestionInputSchema,
} from './api/books'

export type Genre = z.infer<typeof GenreSchema>
export type Book = z.infer<typeof BookSchema>
export type SuggestionInput = z.infer<typeof SuggestionInputSchema>
export type GenreFilter = Genre | 'all'
