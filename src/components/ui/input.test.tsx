import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './input'

describe('Input', () => {
  it('renders correctly', () => {
    render(<Input placeholder="Enter text" />)
    const input = screen.getByPlaceholderText(/enter text/i)
    expect(input).toBeInTheDocument()
  })

  it('accepts different input types', () => {
    const { rerender } = render(<Input type="text" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text')

    rerender(<Input type="email" />)
    const emailInput = screen.getByRole('textbox')
    expect(emailInput).toHaveAttribute('type', 'email')

    rerender(<Input type="password" />)
    const passwordInput = document.querySelector('input[type="password"]')
    expect(passwordInput).toBeInTheDocument()
  })

  it('handles user input', async () => {
    const user = userEvent.setup()
    render(<Input placeholder="Type here" />)

    const input = screen.getByPlaceholderText(/type here/i)
    await user.type(input, 'Hello World')

    expect(input).toHaveValue('Hello World')
  })

  it('calls onChange handler', async () => {
    const handleChange = vi.fn()
    const user = userEvent.setup()

    render(<Input onChange={handleChange} placeholder="Change me" />)
    const input = screen.getByPlaceholderText(/change me/i)

    await user.type(input, 'Test')
    expect(handleChange).toHaveBeenCalled()
  })

  it('can be disabled', async () => {
    const handleChange = vi.fn()
    const user = userEvent.setup()

    render(<Input disabled onChange={handleChange} placeholder="Disabled" />)
    const input = screen.getByPlaceholderText(/disabled/i)

    expect(input).toBeDisabled()
    await user.type(input, 'Test')
    expect(input).toHaveValue('')
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('supports aria-invalid attribute', () => {
    render(<Input aria-invalid={true} />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('supports aria-describedby for error messages', () => {
    render(
      <>
        <Input aria-describedby="error-msg" aria-invalid={true} />
        <span id="error-msg">This field is required</span>
      </>
    )

    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('aria-describedby', 'error-msg')
    expect(screen.getByText(/this field is required/i)).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<Input className="custom-input" />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('custom-input')
  })

  it('is keyboard accessible', async () => {
    const user = userEvent.setup()
    render(<Input placeholder="Focus me" />)

    const input = screen.getByPlaceholderText(/focus me/i)
    await user.tab()

    expect(input).toHaveFocus()
  })

  it('supports value and defaultValue props', () => {
    const { rerender } = render(<Input defaultValue="Default" />)
    expect(screen.getByRole('textbox')).toHaveValue('Default')

    rerender(<Input value="Controlled" onChange={() => {}} />)
    expect(screen.getByRole('textbox')).toHaveValue('Controlled')
  })
})
