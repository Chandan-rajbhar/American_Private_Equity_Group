import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Eye, EyeOff, Info, X } from 'lucide-react';

export function Card({ children, className = '', onClick, interactive = false }) {
  const Component = interactive || onClick ? motion.div : 'div';
  const motionProps =
    interactive || onClick
      ? {
          whileTap: { scale: 0.985 },
          transition: { duration: 0.15 },
        }
      : {};

  return (
    <Component
      onClick={onClick}
      {...motionProps}
      className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card ${
        onClick ? 'cursor-pointer transition-colors hover:border-[#BAC6D1]' : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
}

export function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <h2 className="font-serif text-[19px] font-bold tracking-tight text-[#123244]">{title}</h2>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="text-xs font-bold uppercase tracking-wider text-[#1E4962] transition-opacity active:opacity-60"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  fullWidth = true,
  loading = false,
  disabled = false,
  icon: Icon,
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'bg-[#123244] text-white hover:bg-[#1E4962] shadow-sm',
    secondary: 'bg-[#EBF2F7] text-[#123244] hover:bg-[#DCE8F1]',
    outline: 'border border-[#123244]/20 bg-white text-[#123244] hover:bg-[#F4F8FB]',
    ghost: 'bg-transparent text-[#1E4962] hover:bg-[#F4F8FB]',
    danger: 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100',
  };

  return (
    <motion.button
      type={type}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      disabled={disabled || loading}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
        fullWidth ? 'w-full' : ''
      } ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        Icon && <Icon className="h-4 w-4 shrink-0" />
      )}
      <span>{children}</span>
    </motion.button>
  );
}

export function InputField({
  label,
  error,
  type = 'text',
  icon: Icon,
  multiline = false,
  rows = 4,
  className = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-xs font-bold uppercase tracking-wider text-[#123244]">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && !multiline && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        )}
        {multiline ? (
          <textarea
            rows={rows}
            className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm text-[#1B1B1B] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                : 'border-slate-200 focus:border-[#1E4962] focus:ring-[#1E4962]/15'
            }`}
            {...props}
          />
        ) : (
          <input
            type={resolvedType}
            className={`min-h-[48px] w-full rounded-xl border bg-white py-2.5 text-sm text-[#1B1B1B] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              Icon ? 'pl-10' : 'pl-3.5'
            } ${isPassword ? 'pr-11' : 'pr-3.5'} ${
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                : 'border-slate-200 focus:border-[#1E4962] focus:ring-[#1E4962]/15'
            }`}
            {...props}
          />
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#123244]"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

export function AccordionCard({ title, subtitle, summary, details, icon: Icon, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card className="overflow-hidden p-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-3 p-4 text-left"
      >
        <div className="flex items-start gap-3">
          {Icon && (
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#123244]">
              <Icon className="h-4 w-4" />
            </div>
          )}
          <div>
            <h3 className="text-[15px] font-bold text-[#123244]">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs font-medium text-[#1E4962]">{subtitle}</p>}
            {summary && <p className="mt-1.5 text-sm leading-relaxed text-[#595959]">{summary}</p>}
          </div>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="mt-1 shrink-0 text-[#1E4962]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 bg-[#F4F8FB] px-4 py-3 text-sm leading-relaxed text-[#475569]">
              {details}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export function SampleBadge({ label = 'Sample Demonstration Data', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#BAC6D1] bg-[#EBF2F7] px-2.5 py-1 text-[11px] font-bold text-[#123244] ${className}`}
    >
      <Info className="h-3 w-3 text-[#1E4962]" />
      {label}
    </span>
  );
}

export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card">
      <div className="h-4 w-1/3 rounded bg-slate-200" />
      <div className="mt-3 space-y-2">
        {Array.from({ length: lines }).map((_, idx) => (
          <div
            key={idx}
            className={`h-3 rounded bg-slate-100 ${idx === lines - 1 ? 'w-2/3' : 'w-full'}`}
          />
        ))}
      </div>
    </div>
  );
}

export function BottomSheet({ open, onClose, title, subtitle, children }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-50 flex items-end justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#123244]/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 310 }}
            className="relative z-10 max-h-[84%] w-full overflow-y-auto rounded-t-3xl bg-white px-5 pb-8 pt-3 shadow-elevated mobile-scroll"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                {title && <h3 className="font-serif text-lg font-bold text-[#123244]">{title}</h3>}
                {subtitle && <p className="mt-0.5 text-xs text-[#595959]">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
