/**
 * Example tests for Input component using Jest + React Testing Library
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../Input';
import { Mail } from 'lucide-react';

describe('Input Component', () => {
  describe('Rendering', () => {
    it('renders input field', () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText(/enter text/i)).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Input label="Email" />);
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    });

    it('renders with icon on the left', () => {
      render(<Input icon={Mail} iconPosition="left" placeholder="Email" />);
      expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      render(<Input helperText="We'll never share your email" />);
      expect(screen.getByText(/we'll never share your email/i)).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('displays error message', () => {
      render(<Input error="This field is required" />);
      expect(screen.getByRole('alert')).toHaveTextContent(/this field is required/i);
    });

    it('has aria-invalid when error is present', () => {
      render(<Input error="Error message" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });

    it('does not show helper text when error is present', () => {
      render(<Input error="Error" helperText="Helper text" />);
      expect(screen.queryByText(/helper text/i)).not.toBeInTheDocument();
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });

    it('applies error styling when error is present', () => {
      render(<Input error="Error message" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-danger');
    });
  });

  describe('Value Changes', () => {
    it('updates value on user input', async () => {
      const user = userEvent.setup();
      const handleChange = jest.fn();

      render(<Input onChange={handleChange} />);
      const input = screen.getByRole('textbox');

      await user.type(input, 'test@example.com');

      expect(handleChange).toHaveBeenCalled();
      expect(input).toHaveValue('test@example.com');
    });

    it('accepts controlled value', () => {
      render(<Input value="Controlled value" onChange={() => {}} />);
      expect(screen.getByRole('textbox')).toHaveValue('Controlled value');
    });
  });

  describe('States', () => {
    it('is disabled when disabled prop is true', () => {
      render(<Input disabled />);
      expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('applies disabled styling', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('disabled:opacity-50');
    });
  });

  describe('Input Types', () => {
    it('renders as password field', () => {
      render(<Input type="password" />);
      expect(screen.getByRole('textbox', { hidden: true })).toHaveAttribute('type', 'password');
    });

    it('renders as email field', () => {
      render(<Input type="email" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    });
  });

  describe('Accessibility', () => {
    it('associates label with input using htmlFor', () => {
      render(<Input label="Username" id="username" />);
      const input = screen.getByLabelText(/username/i);
      expect(input).toHaveAttribute('id', 'username');
    });

    it('generates unique id when not provided', () => {
      render(<Input label="Email" />);
      const input = screen.getByLabelText(/email/i);
      expect(input).toHaveAttribute('id');
    });

    it('has aria-describedby for error message', () => {
      render(<Input id="test-input" error="Error message" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'test-input-error');
    });

    it('has aria-describedby for helper text', () => {
      render(<Input id="test-input" helperText="Helper text" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'test-input-helper');
    });

    it('supports required attribute', () => {
      render(<Input required />);
      expect(screen.getByRole('textbox')).toBeRequired();
    });
  });
});
