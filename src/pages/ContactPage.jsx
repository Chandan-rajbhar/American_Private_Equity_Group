import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Navigation,
  MapPin,
  Clock,
  UserCheck,
  Mail,
  User,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { Button, Card, InputField, SectionHeader } from '../components/UI';
import { COMPANY_INFO } from '../data/companyData';
import { contactService } from '../services/contactService';
import { validateEmail, validateRequired } from '../utils/validators';
import { useApp } from '../context/AppContext';

export function ContactPage() {
  const { showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateRequired(form.name, 'Name'),
      email: validateEmail(form.email),
      message: validateRequired(form.message, 'Message'),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      const res = await contactService.submitEnquiry(form);
      setConfirmation({ ...res, name: form.name.trim() });
      setForm({ name: '', email: '', message: '' });
      showToast('Enquiry recorded in preview mode', 'success');
    } catch (err) {
      setErrors({ form: err.message || 'Unable to submit enquiry.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      {/* Atlanta Office Card */}
      <Card className="overflow-hidden p-0">
        <div className="relative h-36 w-full">
          <img
            src={COMPANY_INFO.officePhoto}
            alt="American Private Equity Group Atlanta Office"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#123244] via-[#123244]/35 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#BAC6D1]">
              Corporate Headquarters
            </p>
            <h2 className="font-serif text-lg font-bold">{COMPANY_INFO.name}</h2>
          </div>
        </div>

        <div className="space-y-3 p-4 text-sm text-[#475569]">
          <div className="flex items-start gap-3">
            <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4962]" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Contact</p>
              <p className="font-bold text-[#123244]">{COMPANY_INFO.principal}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4962]" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Address</p>
              <p className="text-[#123244]">{COMPANY_INFO.contact.fullAddress}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4962]" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Business Hours
              </p>
              <div className="mt-0.5 space-y-0.5">
                {COMPANY_INFO.hours.schedule.map((row) => (
                  <p key={row.day} className="text-xs text-[#123244]">
                    <span className="font-bold">{row.day}:</span> {row.time}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Mobile Actions: Call Now & Get Directions */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <a
              href={COMPANY_INFO.contact.phoneHref}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#123244] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E4962]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>

            <a
              href={COMPANY_INFO.contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#123244]/20 bg-[#F4F8FB] px-3 py-2.5 text-xs font-bold text-[#123244] transition-colors hover:bg-[#EBF2F7]"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
          </div>

          <p className="text-center text-xs text-slate-500">
            Direct Telephone: <span className="font-bold text-[#123244]">{COMPANY_INFO.contact.phoneDisplay}</span>
          </p>
        </div>
      </Card>

      {/* Send a Note / Inquiry Form */}
      <section>
        <SectionHeader title="Send a Note" />

        {confirmation ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-[#BAC6D1] bg-white p-5 text-center shadow-card"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF2F7] text-[#123244]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-[#123244]">
              Enquiry Received
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#595959]">
              Thank you, {confirmation.name}. Your message has been formatted for{' '}
              {COMPANY_INFO.name}.
            </p>
            <p className="mt-2 text-xs font-bold text-[#1E4962]">
              Demo Reference: {confirmation.referenceId} · {confirmation.submittedAt}
            </p>
            <div className="mt-4">
              <Button variant="secondary" onClick={() => setConfirmation(null)}>
                Send Another Note
              </Button>
            </div>
          </motion.div>
        ) : (
          <Card>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <InputField
                label="Name"
                icon={User}
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                error={errors.name}
              />

              <InputField
                label="Email"
                type="email"
                icon={Mail}
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                error={errors.email}
              />

              <InputField
                label="Message"
                multiline
                rows={4}
                placeholder="How can our team assist you?"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                error={errors.message}
              />

              {errors.form && (
                <p className="text-xs font-medium text-red-600">{errors.form}</p>
              )}

              <Button type="submit" icon={Send} loading={submitting}>
                Send Enquiry
              </Button>
            </form>
          </Card>
        )}
      </section>
    </motion.div>
  );
}
