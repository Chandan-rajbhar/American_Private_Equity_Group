import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Building2, Lock, CheckCircle2, Info } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button, InputField } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword, validateRequired } from '../utils/validators';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, authLoading } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    organization: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      fullName: validateRequired(form.fullName, 'Full name'),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword:
        form.confirmPassword !== form.password ? 'Passwords do not match.' : '',
    };
    setErrors(nextErrors);
    setServerError('');

    if (Object.values(nextErrors).some(Boolean)) return;

    try {
      await register(form);
      setSuccess(true);
      setTimeout(() => navigate('/app/home', { replace: true }), 500);
    } catch (err) {
      setServerError(err.message || 'Registration could not be completed.');
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Set up a partner profile preview for American Private Equity Group."
    >
      <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#BAC6D1]/60 bg-[#F4F8FB] p-3.5 text-xs leading-relaxed text-[#1E4962]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#123244]" />
        <span>
          Demo registration creates a temporary in-memory session only (no live backend connected).
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          label="Full Name"
          icon={User}
          placeholder="Jordan Taylor"
          value={form.fullName}
          onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
          error={errors.fullName}
        />

        <InputField
          label="Email Address"
          type="email"
          icon={Mail}
          placeholder="jordan@company.com"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          error={errors.email}
        />

        <InputField
          label="Organization (Optional)"
          icon={Building2}
          placeholder="Firm or family office"
          value={form.organization}
          onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
        />

        <InputField
          label="Password"
          type="password"
          icon={Lock}
          placeholder="Minimum 6 characters"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          error={errors.password}
        />

        <InputField
          label="Confirm Password"
          type="password"
          icon={Lock}
          placeholder="Re-enter password"
          value={form.confirmPassword}
          onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
          error={errors.confirmPassword}
        />

        {serverError && (
          <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {serverError}
          </p>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl bg-[#EBF2F7] px-3.5 py-2.5 text-xs font-bold text-[#123244]">
            <CheckCircle2 className="h-4 w-4 text-[#1E4962]" />
            <span>Account preview created. Redirecting…</span>
          </div>
        )}

        <Button type="submit" loading={authLoading}>
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#595959]">
        Already registered?{' '}
        <Link to="/auth/login" className="font-bold text-[#123244] hover:underline">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
