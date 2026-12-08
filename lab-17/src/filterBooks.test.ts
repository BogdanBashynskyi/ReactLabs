import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const books: Book[] = [
  {
    id: 'shadows',
    title: 'Тіні забутих предків',
    author: 'Михайло Коцюбинський',
    year: 1911,
    genre: 'novel',
  },
  {
    id: 'hobbit',
    title: 'Гаррі Поттер і філософський камінь',
    author: 'Джоан Ролінґ',
    year: 1997,
    genre: 'fantasy',
  },
  {
    id: 'history',
    title: 'Історія України-Руси',
    author: 'Михайло Грушевський',
    year: 1898,
    genre: 'history',
  },
  {
    id: 'cosmos',
    title: 'Космос',
    author: 'Карл Саган',
    year: 1980,
    genre: 'science',
  },
]

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    expect(filterBooks(books, 'філософський', 'all')).toEqual([books[1]])
  })

  it('знаходить книжку за частиною імені автора', () => {
    expect(filterBooks(books, 'Грушев', 'all')).toEqual([books[2]])
  })

  it('не залежить від регістру літер у пошуку', () => {
    expect(filterBooks(books, 'кАРЛ сАГ', 'all')).toEqual([books[3]])
  })

  it('залишає лише книжки обраного жанру', () => {
    expect(filterBooks(books, '', 'fantasy')).toEqual([books[1]])
  })

  it('застосовує пошук і жанр одночасно', () => {
    expect(filterBooks(books, 'Михайло', 'history')).toEqual([books[2]])
  })

  it('не повертає книжки жанру, які не відповідають пошуку', () => {
    expect(filterBooks(books, 'Космос', 'history')).toEqual([])
  })

  it('повертає всі книжки для порожнього пошуку й жанру «all»', () => {
    expect(filterBooks(books, '', 'all')).toEqual(books)
  })
})
