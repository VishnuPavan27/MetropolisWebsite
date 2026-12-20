import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 max-w-sm flex items-center gap-gutter-sm bg-light-primary text-light-on-primary border border-accent px-gutter-md py-gutter-sm rounded-md shadow-lg no-print"
    >
      <CheckCircle2 className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
      <p className="font-body text-body-md text-light-on-primary">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 text-light-on-primary-container hover:text-light-on-primary"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
