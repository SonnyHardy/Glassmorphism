import { useState, type FormEvent } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Card, CardBody, CardTitle } from '../components';
import { Input } from '../components';
import { Button } from '../components';
import { Alert } from '../components';

export const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Validation
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }

      if (!/\S+@\S+\.\S+/.test(email)) {
        setError('Please enter a valid email address');
        return;
      }

      console.log('Sign in successful', { email });
    } catch (err) {
      console.log(err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md" glass>
        <CardBody>
          <CardTitle className="text-center mb-6">
            <span className="text-[var(--type-h1)] font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] bg-clip-text text-transparent">
              Welcome Back
            </span>
          </CardTitle>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert type="error">
                {error}
              </Alert>
            )}

            <Input
              type="email"
              placeholder="Email address"
              label="Email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email address"
              autoComplete="email"
            />

            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                label="Password"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-label="Password"
                autoComplete="current-password"
                className="pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[42px] text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary checkbox-sm"
                />
                <span className="text-[var(--color-muted)]">Remember me</span>
              </label>
              <a
                href="#"
                className="link link-primary link-hover text-[var(--color-primary)]"
              >
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              loading={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>

            <div className="divider text-[var(--color-muted)] text-sm">OR</div>

            <div className="text-center text-sm text-[var(--color-muted)]">
              Don't have an account?{' '}
              <a href="#" className="link link-primary link-hover text-[var(--color-primary)]">
                Sign up
              </a>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};
