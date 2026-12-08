import type { ChangeEvent } from 'react'
import { GenreSchema } from '../api/books'
import { GENRE_LABELS } from '../genres'
import type { GenreFilter } from '../types'

export type BookFiltersProps = {
  query: string
  genre: GenreFilter
  onQueryChange: (query: string) => void
  onGenreChange: (genre: GenreFilter) => void
}

// Пошук за назвою або автором і вибір жанру. Значення зберігає App.
export function BookFilters({
  query,
  genre,
  onQueryChange,
  onGenreChange,
}: BookFiltersProps) {
  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    onQueryChange(event.target.value)
  }

  function handleGenreChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value
    if (value === 'all') {
      onGenreChange(value)
      return
    }

    const result = GenreSchema.safeParse(value)
    if (result.success) {
      onGenreChange(result.data)
    }
  }

  return (
    <div className="filters">
      <label>
        Пошук за назвою або автором
        <input type="search" value={query} onChange={handleQueryChange} />
      </label>
      <label>
        Жанр
        <select value={genre} onChange={handleGenreChange}>
          <option value="all">Усі жанри</option>
          {Object.entries(GENRE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
