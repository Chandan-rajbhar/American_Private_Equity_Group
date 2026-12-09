import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { Button, InputField } from '../components/UI';
import { authService } from '../services/authService';
import { validateEmail } from '../utils/validators';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultMessage, setResultMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    setError(emailErr);
    if (emailErr) return;

    setLoading(true);
    try {
      const res = await authService.requestPasswordReset({ email });
      setResultMessage(res.message);
    } catch (err) {
      setError(err.message || 'Unable to process request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Enter your registered email address to request recovery instructions."
      backTo="/auth/login"
    >
      {resultMessage ? (
        <div className="space-y-5 rounded-2xl border border-[#BAC6D1] bg-[#F4F8FB] p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4962]" />
            <div>
              <h3 className="text-sm font-bold text-[#123244]">Request Submitted</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#595959]">{resultMessage}</p>
            </div>
          </div>
          <Link to="/auth/login" className="block">
            <Button variant="primary">Return to Sign In</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <InputField
            label="Email Address"
            type="email"
            icon={Mail}
            placeholder="partner@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />

          <Button type="submit" loading={loading}>
            Send Reset Instructions
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
