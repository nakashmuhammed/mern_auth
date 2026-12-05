
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    try {
      setSubmitting(true);
      await login(email.trim(), password);
      navigate('/home', { replace: true });
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      setError(
        serverMessage ||
          'Unable to sign in. Please check your credentials and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-4 py-12 text-white">

      {/* Background glow */}
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[600px] w-[500px] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, #d94678 0%, #792044 35%, transparent 70%)',
        }}
      />

      {/* Branding */}
      <div className="absolute left-6 top-7 z-10 flex items-center gap-2 sm:left-10">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-bold">
          M
        </div>
        <span className="text-sm font-semibold tracking-wide">
          MERN AUTH
        </span>
      </div>

      {/* Login form */}
      <main className="relative z-10 w-full max-w-md">

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9">

          <div className="mb-8 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-rose-300">
              Welcome Back
            </span>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Sign in to your account
            </h1>

            <p className="mt-3 text-sm leading-6 text-white/50">
              Enter your details below to continue.
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-rose-400/70 focus:ring-2 focus:ring-rose-400/10"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-white/80"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 pr-16 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-rose-400/70 focus:ring-2 focus:ring-rose-400/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-4 text-xs font-medium text-white/40 transition hover:text-rose-300"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-gradient-to-r from-rose-500 to-pink-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-950/30 transition duration-300 hover:from-rose-400 hover:to-pink-500 hover:shadow-rose-900/40 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-[#111] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>

          </form>

          <div className="my-7 h-px bg-white/10" />

          <p className="text-center text-sm text-white/50">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-rose-300 transition hover:text-rose-200"
            >
              Create an account
            </Link>
          </p>

        </div>

        <p className="mt-6 text-center text-xs tracking-wide text-white/30">
          © {new Date().getFullYear()} MERN AUTH
        </p>

      </main>
    </div>
  );
}
