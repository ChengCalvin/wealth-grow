import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmail, signInWithGoogle } from '../../services/firebase';
import './auth.scss';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmail(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);

    try {
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth__container">
        <h1 className="auth__title">Welcome Back</h1>
        <p className="auth__subtitle">Sign in to your account</p>

        {error && <div className="auth__error">{error}</div>}

        <form className="auth__form" onSubmit={handleEmailLogin}>
          <div className="auth__form-group">
            <label htmlFor="email" className="auth__label">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="auth__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="auth__form-group">
            <label htmlFor="password" className="auth__label">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="auth__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="auth__button auth__button--primary"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth__divider">
          <span>or</span>
        </div>

        <button
          type="button"
          className="auth__button auth__button--google"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          Sign in with Google
        </button>

        <p className="auth__footer">
          Don't have an account?{' '}
          <Link to="/register" className="auth__link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};
