import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SuggestionForm } from './SuggestionForm'

describe('SuggestionForm', () => {
  it('вимагає автора перед надсиланням пропозиції', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn(async () => {})
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByRole('textbox', { name: 'Назва' }), 'Космос')
    await user.type(
      screen.getByRole('textbox', { name: 'Ваш email' }),
      'reader@example.com',
    )
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(screen.getByText('Вкажіть автора')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('пов’язує повідомлення про помилку з відповідним полем', async () => {
    const user = userEvent.setup()
    render(<SuggestionForm onSubmit={vi.fn(async () => {})} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    const emailField = screen.getByRole('textbox', {
      name: 'Ваш email',
      description: 'Вкажіть email',
    })
    expect(emailField).toHaveAttribute('aria-invalid', 'true')
    expect(emailField).toHaveAccessibleDescription('Вкажіть email')
  })
})
