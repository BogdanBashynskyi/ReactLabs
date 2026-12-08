import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'

async function renderLoadedApp() {
  const result = render(<App />)
  await screen.findAllByRole('article')
  return result
}

describe('App', () => {
  it('показує стан завантаження, а потім 12 карток книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('фільтрує книжки за введеним пошуковим запитом', async () => {
    const user = userEvent.setup()
    await renderLoadedApp()

    await user.type(screen.getByRole('searchbox'), 'Космос')

    expect(await screen.findAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Космос' })).toBeInTheDocument()
  })

  it('залишає лише книжки обраного жанру', async () => {
    const user = userEvent.setup()
    await renderLoadedApp()

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Жанр' }),
      'Наука',
    )

    expect(await screen.findAllByRole('article')).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'Космос' })).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Місто' }),
    ).not.toBeInTheDocument()
  })

  it('збільшує лічильник обраного після натискання кнопки в картці', async () => {
    const user = userEvent.setup()
    await renderLoadedApp()
    const card = screen.getByRole('article', { name: 'Космос' })

    await user.click(within(card).getByRole('button', { name: 'В обране' }))

    expect(screen.getByText('Обране: 1')).toBeInTheDocument()
  })

  it('повторно завантажує каталог після помилки сервера', async () => {
    const user = userEvent.setup()
    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    render(<App />)

    expect(await screen.findByRole('alert')).toHaveTextContent('500')
    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))

    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('не має порушень доступності після завантаження каталогу', async () => {
    const { container } = await renderLoadedApp()

    await expectNoAxeViolations(container)
  })
})
