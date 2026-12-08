import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookCard } from './BookCard'
import type { Book } from '../types'

const book: Book = {
  id: 'book-42',
  title: 'Космос',
  author: 'Карл Саган',
  year: 1980,
  genre: 'science',
}

describe('BookCard', () => {
  it('відображає назву книжки як заголовок', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByRole('heading', { name: 'Космос' })).toBeInTheDocument()
  })

  it('показує автора та рік видання', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByText('Карл Саган, 1980')).toBeInTheDocument()
  })

  it('оновлює стан кнопки «В обране» після зміни isFavorite', () => {
    const onToggleFavorite = vi.fn()
    const { rerender } = render(
      <BookCard
        book={book}
        isFavorite={true}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()

    rerender(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: false }),
    ).toBeInTheDocument()
  })

  it('викликає onToggleFavorite з id книжки після натискання', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith(book.id)
  })
})
