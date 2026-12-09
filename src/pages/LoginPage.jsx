import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Info, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button, InputField } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validators';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, authLoading } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(nextErrors);
    setServerError('');

    if (nextErrors.email || nextErrors.password) return;

    try {
      await login(form);
      setSuccess(true);
      setTimeout(() => navigate('/app/home', { replace: true }), 450);
    } catch (err) {
      setServerError(err.message || 'Unable to sign in.');
    }
  };

  return (
    <AuthLayout
      title="Partner Sign In"
      subtitle="Access your American Private Equity Group mobile experience."
    >
      <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#BAC6D1]/60 bg-[#F4F8FB] p-3.5 text-xs leading-relaxed text-[#1E4962]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#123244]" />
        <span>
          Local demonstration session: authentication validates inputs and prepares state for
          future backend integration.
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          label="Email Address"
          type="email"
          icon={Mail}
          placeholder="partner@company.com"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          error={errors.email}
          autoComplete="email"
        />

        <InputField
          label="Password"
          type="password"
          icon={Lock}
          placeholder="Enter your password"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          error={errors.password}
          autoComplete="current-password"
        />

        <div className="flex justify-end">
          <Link
            to="/auth/forgot-password"
            className="text-xs font-bold text-[#1E4962] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {serverError && (
          <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {serverError}
          </p>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl bg-[#EBF2F7] px-3.5 py-2.5 text-xs font-bold text-[#123244]">
            <CheckCircle2 className="h-4 w-4 text-[#1E4962]" />
            <span>Signed in. Opening dashboard…</span>
          </div>
        )}

        <Button type="submit" loading={authLoading}>
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#595959]">
        New partner?{' '}
        <Link to="/auth/register" className="font-bold text-[#123244] hover:underline">
          Create Account
        </Link>
      </p>
    </AuthLayout>
  );
}
