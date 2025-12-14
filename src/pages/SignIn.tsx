import React, { useState, type FormEvent } from 'react';
import { Mail, Lock, LogIn, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components';
import { Input } from '../components';
import { Button } from '../components';
import { Alert } from '../components';
import { Modal, ModalFooter } from '../components';

/**
 * SignIn Page
 * Production-ready sign-in page demonstrating the glassmorphism design system
 */
export const SignIn: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Reset errors
    setError('');
    setEmailError('');
    setPasswordError('');

    // Validation
    let hasError = false;

    if (!email) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    }

    if (hasError) return;

    // Simulate API call
    setLoading(true);

    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate authentication (for demo purposes)
      if (email === 'demo@example.com' && password === 'password') {
        // Show success modal
        setShowSuccessModal(true);
        // In a real app, redirect to dashboard or store auth token
      } else {
        setError('Invalid email or password. Try demo@example.com / password');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-bg">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl" />
      </div>

      {/* Sign In Card */}
      <Card className="w-full max-w-md relative z-10">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
              <LogIn className="w-8 h-8 text-on-primary" />
            </div>
          </div>
          <CardTitle className="text-center">Welcome Back</CardTitle>
          <p className="text-center text-muted mt-2">
            Sign in to your account to continue
          </p>
        </CardHeader>

        <CardContent>
          {error && (
            <Alert variant="danger" className="mb-4" dismissible onDismiss={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              icon={Mail}
              iconPosition="left"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
              disabled={loading}
              autoComplete="email"
              required
            />

            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              icon={Lock}
              iconPosition="left"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError}
              disabled={loading}
              autoComplete="current-password"
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-glass-border bg-glass-bg text-primary focus:ring-2 focus:ring-primary focus:ring-offset-0"
                />
                <span className="text-text">Remember me</span>
              </label>
              <a
                href="#"
                className="text-primary hover:text-primary-600 transition-fast focus-visible:outline-none"
              >
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
              disabled={loading}
            >
              Sign In
            </Button>

            <p className="text-center text-sm text-muted">
              Don't have an account?{' '}
              <a
                href="#"
                className="text-primary hover:text-primary-600 transition-fast focus-visible:outline-none"
              >
                Sign up
              </a>
            </p>
          </form>
        </CardContent>
      </Card>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Registration Successful!"
        size="sm"
      >
        <div className="text-center py-4">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
          </div>
          <p className="text-text mb-2">
            Welcome! You have been successfully registered.
          </p>
          <p className="text-muted text-sm">
            You can now access your dashboard and explore all features.
          </p>
        </div>
        <ModalFooter>
          <Button
            variant="primary"
            onClick={() => setShowSuccessModal(false)}
            className="w-full"
          >
            Continue
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default SignIn;
