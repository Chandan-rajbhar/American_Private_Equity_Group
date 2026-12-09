import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bell,
  Building2,
  ChevronRight,
  Edit3,
  HelpCircle,
  Lock,
  LogOut,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { BottomSheet, Button, Card, InputField } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO } from '../data/companyData';
import { getInitials } from '../utils/formatters';
import { validateEmail, validateRequired } from '../utils/validators';

function SettingsRow({ icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F4F8FB]"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#123244]">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#123244]">{title}</p>
          {subtitle && <p className="truncate text-xs text-[#595959]">{subtitle}</p>}
        </div>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
    </button>
  );
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <div>
        <p className="text-sm font-bold text-[#123244]">{label}</p>
        <p className="text-xs text-[#595959]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[#123244]' : 'bg-slate-200'
        }`}
      >
        <span
          className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, updateProfile, logout, authLoading } = useAuth();
  const { preferences, updatePreference, showToast } = useApp();

  const [activeSheet, setActiveSheet] = useState(null); // 'edit' | 'notifications' | 'privacy' | 'help' | 'about'
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    organization: user?.organization || '',
    phone: user?.phone || '',
  });
  const [editErrors, setEditErrors] = useState({});

  const openEdit = () => {
    setEditForm({
      name: user?.name || '',
      email: user?.email || '',
      organization: user?.organization || '',
      phone: user?.phone || '',
    });
    setEditErrors({});
    setActiveSheet('edit');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const errs = {
      name: validateRequired(editForm.name, 'Full name'),
      email: validateEmail ? validateEmail(editForm.email) : '',
    };
    setEditErrors(errs);
    if (errs.name || errs.email) return;

    await updateProfile(editForm);
    setActiveSheet(null);
    showToast('Profile updated in local session', 'success');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/get-started', { replace: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      {/* Profile Summary Card */}
      <Card className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="flex h-13 w-13 h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#123244] font-serif text-base font-bold text-white">
            {getInitials(user?.name)}
          </div>
          <div className="min-w-0">
            <h2 className="truncate font-serif text-lg font-bold text-[#123244]">
              {user?.name || 'Valued Partner'}
            </h2>
            <p className="truncate text-xs text-[#595959]">{user?.email}</p>
            <span className="mt-1 inline-block rounded-full bg-[#EBF2F7] px-2.5 py-0.5 text-[10px] font-bold text-[#1E4962]">
              {user?.organization || 'Preview Mode'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={openEdit}
          aria-label="Edit profile"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#123244] hover:bg-[#F4F8FB]"
        >
          <Edit3 className="h-4 w-4" />
        </button>
      </Card>

      {/* Account & Preferences Section */}
      <section>
        <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
          Account & Preferences
        </p>
        <Card className="divide-y divide-slate-100 overflow-hidden p-0">
          <SettingsRow
            icon={Edit3}
            title="Edit Profile"
            subtitle="Update name, organization & phone"
            onClick={openEdit}
          />
          <SettingsRow
            icon={Bell}
            title="Notification Preferences"
            subtitle="Manage alerts and update notices"
            onClick={() => setActiveSheet('notifications')}
          />
          <SettingsRow
            icon={Lock}
            title="Privacy & Security"
            subtitle="Session state & future API auth"
            onClick={() => setActiveSheet('privacy')}
          />
        </Card>
      </section>

      {/* Firm & Support Section */}
      <section>
        <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
          Company & Support
        </p>
        <Card className="divide-y divide-slate-100 overflow-hidden p-0">
          <SettingsRow
            icon={PhoneCall}
            title="Contact & Enquiries"
            subtitle={COMPANY_INFO.contact.phoneDisplay}
            onClick={() => navigate('/app/contact')}
          />
          <SettingsRow
            icon={HelpCircle}
            title="Help & Support"
            subtitle="Hours & direct firm assistance"
            onClick={() => setActiveSheet('help')}
          />
          <SettingsRow
            icon={Building2}
            title="About American Private Equity Group"
            subtitle="Atlanta, Georgia"
            onClick={() => setActiveSheet('about')}
          />
        </Card>
      </section>

      {/* Logout */}
      <Button
        variant="danger"
        icon={LogOut}
        loading={authLoading}
        onClick={handleLogout}
      >
        Sign Out
      </Button>

      <p className="pb-2 text-center text-[11px] text-slate-400">
        {COMPANY_INFO.copyright}
      </p>

      {/* Edit Profile Sheet */}
      <BottomSheet
        open={activeSheet === 'edit'}
        onClose={() => setActiveSheet(null)}
        title="Edit Profile"
        subtitle="Changes apply to your active demonstration session"
      >
        <form onSubmit={handleSaveProfile} className="space-y-3.5">
          <InputField
            label="Full Name"
            value={editForm.name}
            onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
            error={editErrors.name}
          />
          <InputField
            label="Email Address"
            type="email"
            value={editForm.email}
            onChange={(e) => setEditForm((f) => ({ ...f, email: e.target.value }))}
            error={editErrors.email}
          />
          <InputField
            label="Organization"
            value={editForm.organization}
            onChange={(e) => setEditForm((f) => ({ ...f, organization: e.target.value }))}
          />
          <InputField
            label="Phone"
            value={editForm.phone}
            onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
          />
          <div className="pt-2">
            <Button type="submit" loading={authLoading}>
              Save Changes
            </Button>
          </div>
        </form>
      </BottomSheet>

      {/* Notifications Sheet */}
      <BottomSheet
        open={activeSheet === 'notifications'}
        onClose={() => setActiveSheet(null)}
        title="Notification Preferences"
        subtitle="Control how demonstration updates appear"
      >
        <div className="divide-y divide-slate-100">
          <ToggleRow
            label="Firm Announcements"
            description="Strategy letters and corporate updates"
            checked={preferences.firmAnnouncements}
            onChange={() => updatePreference('firmAnnouncements')}
          />
          <ToggleRow
            label="Investor Portal Notices"
            description="Sample statement & activity alerts"
            checked={preferences.portfolioNotices}
            onChange={() => updatePreference('portfolioNotices')}
          />
          <ToggleRow
            label="Email Summary Digest"
            description="Ready for backend notification service"
            checked={preferences.emailDigest}
            onChange={() => updatePreference('emailDigest')}
          />
        </div>
      </BottomSheet>

      {/* Privacy & Security Sheet */}
      <BottomSheet
        open={activeSheet === 'privacy'}
        onClose={() => setActiveSheet(null)}
        title="Privacy & Security"
        subtitle="Authentication architecture overview"
      >
        <div className="space-y-4 text-sm leading-relaxed text-[#475569]">
          <div className="flex items-start gap-2.5 rounded-2xl bg-[#F4F8FB] p-3.5 text-xs text-[#123244]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4962]" />
            <span>
              This application currently runs in local demonstration mode. No credentials are
              transmitted or stored on an external server until your backend API is connected.
            </span>
          </div>
          <ToggleRow
            label="Biometric Prompt Preference"
            description="UI toggle prepared for native/WebAuthn integration"
            checked={preferences.biometricPrompt}
            onChange={() => updatePreference('biometricPrompt')}
          />
        </div>
      </BottomSheet>

      {/* Help & Support Sheet */}
      <BottomSheet
        open={activeSheet === 'help'}
        onClose={() => setActiveSheet(null)}
        title="Help & Support"
        subtitle="Direct firm contact details"
      >
        <div className="space-y-3 text-sm text-[#475569]">
          <p>
            For direct inquiries, contact <strong className="text-[#123244]">{COMPANY_INFO.principal}</strong> at our Atlanta office during business hours ({COMPANY_INFO.hours.summary}).
          </p>
          <div className="rounded-xl bg-[#F4F8FB] p-3.5 text-xs space-y-1 text-[#123244]">
            <p><strong>Phone:</strong> {COMPANY_INFO.contact.phoneDisplay}</p>
            <p><strong>Address:</strong> {COMPANY_INFO.contact.fullAddress}</p>
          </div>
          <Button
            onClick={() => {
              setActiveSheet(null);
              navigate('/app/contact');
            }}
          >
            Go to Contact & Enquiries
          </Button>
        </div>
      </BottomSheet>

      {/* About Company Sheet */}
      <BottomSheet
        open={activeSheet === 'about'}
        onClose={() => setActiveSheet(null)}
        title={COMPANY_INFO.name}
        subtitle="Corporate Profile"
      >
        <div className="space-y-3 text-sm leading-relaxed text-[#475569]">
          <p>{COMPANY_INFO.statement}</p>
          <p className="text-xs text-[#595959]">
            Headquarters: {COMPANY_INFO.contact.fullAddress}
          </p>
          <a
            href={COMPANY_INFO.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs font-bold text-[#1E4962] underline"
          >
            Visit american-privateequity.com
          </a>
        </div>
      </BottomSheet>
    </motion.div>
  );
}
