import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signUpWithEmail, signInWithGoogle } from '../../services/firebase';
import './auth.scss';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await signUpWithEmail(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    setLoading(true);

    try {
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign up with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth__container">
        <h1 className="auth__title">Create Account</h1>
        <p className="auth__subtitle">Sign up to get started</p>

        {error && <div className="auth__error">{error}</div>}

        <form className="auth__form" onSubmit={handleRegister}>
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

          <div className="auth__form-group">
            <label htmlFor="confirmPassword" className="auth__label">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              className="auth__input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="auth__button auth__button--primary"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div className="auth__divider">
          <span>or</span>
        </div>

        <button
          type="button"
          className="auth__button auth__button--google"
          onClick={handleGoogleSignup}
          disabled={loading}
        >
          Sign up with Google
        </button>

        <p className="auth__footer">
          Already have an account?{' '}
          <Link to="/login" className="auth__link">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
