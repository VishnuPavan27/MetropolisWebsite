import { useState, type FormEvent } from 'react';
import { ShieldCheck, User, X } from 'lucide-react';
import type { AuthSession } from '../types/portal';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSignIn: (session: AuthSession) => void;
}

export function LoginModal({ open, onClose, onSignIn }: LoginModalProps) {
  const [role, setRole] = useState<'resident' | 'admin'>('resident');
  const [email, setEmail] = useState('ananya.b904@metropolispristine.org');
  const [password, setPassword] = useState('••••••••••');
  const [unit, setUnit] = useState('Tower B · 904');

  if (!open) return null;

  const handleRoleSwitch = (nextRole: 'resident' | 'admin') => {
    setRole(nextRole);
    if (nextRole === 'admin') {
      setEmail('secretary@metropolispristine.org');
      setUnit('Association Office');
    } else {
      setEmail('ananya.b904@metropolispristine.org');
      setUnit('Tower B · 904');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim();
    if (!cleanedEmail) return;
    onSignIn({
      email: cleanedEmail,
      name: role === 'admin' ? 'Vikramaditya Shetty' : 'Ananya Deshmukh',
      role,
      unit: unit.trim() || (role === 'admin' ? 'Association Office' : 'Tower B · 904'),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-xl p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 id="login-modal-title" className="font-headline text-headline-md text-light-primary">
            Portal Sign In
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-light-surface-container-low border border-light-outline-variant rounded-md">
          <button
            type="button"
            onClick={() => handleRoleSwitch('resident')}
            className={`inline-flex items-center justify-center gap-gutter-xs py-2 px-3 rounded font-label text-label-sm transition-colors duration-150 ${
              role === 'resident'
                ? 'bg-light-surface-container-lowest text-light-primary shadow-sm border border-light-outline-variant/60'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <User className="w-4 h-4" aria-hidden="true" />
            Resident
          </button>
          <button
            type="button"
            onClick={() => handleRoleSwitch('admin')}
            className={`inline-flex items-center justify-center gap-gutter-xs py-2 px-3 rounded font-label text-label-sm transition-colors duration-150 ${
              role === 'admin'
                ? 'bg-light-surface-container-lowest text-light-primary shadow-sm border border-light-outline-variant/60'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Committee Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-email" className="font-label text-label-lg text-light-on-surface">
              Resident or Admin Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="resident@metropolispristine.org"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-unit" className="font-label text-label-lg text-light-on-surface">
              Tower &amp; Flat Unit
            </label>
            <input
              id="login-unit"
              type="text"
              required
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="Tower B · 904"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="login-password" className="font-label text-label-lg text-light-on-surface">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm rounded">
            {role === 'admin'
              ? 'Committee Admin mode unlocks editing society details, posting notices, and updating resident request statuses.'
              : 'Resident mode pre-fills your flat details for amenity bookings and inquiry tracking.'}
          </p>
          <button
            type="submit"
            className="w-full py-gutter-sm px-gutter-lg rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors duration-150"
          >
            Sign In to Portal
          </button>
        </form>
      </div>
    </div>
  );
}
