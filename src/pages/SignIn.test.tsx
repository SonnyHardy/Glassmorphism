import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignIn from './SignIn'
import { Toaster } from '@/components/ui/sonner'

// Mock toast
vi.mock('sonner', async () => {
  const actual = await vi.importActual('sonner')
  return {
    ...actual,
    toast: {
      success: vi.fn(),
      error: vi.fn(),
      info: vi.fn(),
    },
  }
})

describe('SignIn Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders all form elements', () => {
    render(
      <>
        <SignIn />
        <Toaster />
      </>
    )

    expect(screen.getByText(/welcome back/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/remember me/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('displays email and password inputs with icons', () => {
    render(<SignIn />)

    const emailInput = screen.getByPlaceholderText(/name@example.com/i)
    const passwordInput = screen.getByPlaceholderText(/enter your password/i)

    expect(emailInput).toBeInTheDocument()
    expect(passwordInput).toBeInTheDocument()
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('validates required fields', async () => {
    const user = userEvent.setup()
    render(<SignIn />)

    const submitButton = screen.getByRole('button', { name: /sign in/i })

    // Try to submit without filling fields
    await user.click(submitButton)

    // Check that form fields are still present (validation prevents submission)
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument()
  })

  it('validates password length', async () => {
    const user = userEvent.setup()
    render(<SignIn />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, '12345')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument()
    })
  })

  it('shows loading state when form is submitted', async () => {
    const user = userEvent.setup()
    render(<SignIn />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/signing in/i)).toBeInTheDocument()
      expect(submitButton).toBeDisabled()
    })
  })

  it('handles successful login', async () => {
    const { toast } = await import('sonner')
    const user = userEvent.setup()
    render(<SignIn />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'demo@example.com')
    await user.type(passwordInput, 'password')
    await user.click(submitButton)

    await waitFor(
      () => {
        expect(toast.success).toHaveBeenCalledWith('Successfully signed in!')
      },
      { timeout: 3000 }
    )
  })

  it('handles login failure', async () => {
    const { toast } = await import('sonner')
    const user = userEvent.setup()
    render(<SignIn />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'wrong@example.com')
    await user.type(passwordInput, 'wrongpassword')
    await user.click(submitButton)

    await waitFor(
      () => {
        expect(toast.error).toHaveBeenCalledWith('Invalid email or password. Please try again.')
      },
      { timeout: 3000 }
    )
  })

  it('toggles remember me checkbox', async () => {
    const user = userEvent.setup()
    render(<SignIn />)

    const checkbox = screen.getByRole('checkbox', { name: /remember me/i })
    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)
    expect(checkbox).toBeChecked()

    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('has accessible form labels', () => {
    render(<SignIn />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password/i)

    expect(emailInput).toHaveAttribute('id', 'email')
    expect(passwordInput).toHaveAttribute('id', 'password')
  })

  it('includes forgot password link', () => {
    render(<SignIn />)

    const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i })
    expect(forgotPasswordLink).toBeInTheDocument()
    expect(forgotPasswordLink).toHaveAttribute('href', '#')
  })

  it('includes sign up link', () => {
    render(<SignIn />)

    const signUpLink = screen.getByRole('link', { name: /sign up/i })
    expect(signUpLink).toBeInTheDocument()
    expect(signUpLink).toHaveAttribute('href', '#')
  })

  it('disables form inputs when loading', async () => {
    const user = userEvent.setup()
    render(<SignIn />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/^password/i)
    const checkbox = screen.getByRole('checkbox', { name: /remember me/i })
    const submitButton = screen.getByRole('button', { name: /sign in/i })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(emailInput).toBeDisabled()
      expect(passwordInput).toBeDisabled()
      expect(checkbox).toBeDisabled()
    })
  })

  it('is keyboard navigable', async () => {
    const user = userEvent.setup()
    render(<SignIn />)

    // Tab through form elements
    await user.tab() // Email input
    expect(screen.getByLabelText(/email/i)).toHaveFocus()

    await user.tab() // Forgot password link
    expect(screen.getByRole('link', { name: /forgot password/i })).toHaveFocus()

    await user.tab() // Password input
    expect(screen.getByLabelText(/^password/i)).toHaveFocus()

    await user.tab() // Remember me checkbox
    expect(screen.getByRole('checkbox', { name: /remember me/i })).toHaveFocus()

    await user.tab() // Sign in button
    expect(screen.getByRole('button', { name: /sign in/i })).toHaveFocus()
  })
})
