import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import type { AuthSession, PortalConfig, ResidentInquiry } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface ContactViewProps {
  config: PortalConfig;
  inquiries: ResidentInquiry[];
  session: AuthSession | null;
  onAddInquiry: (inquiry: ResidentInquiry) => void;
  onUpdateInquiryStatus: (id: string, status: ResidentInquiry['status']) => void;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function ContactView({
  config,
  inquiries,
  session,
  onAddInquiry,
  onUpdateInquiryStatus,
  onBack,
  onNotify,
}: ContactViewProps) {
  const [name, setName] = useState(session?.name ?? '');
  const [unit, setUnit] = useState(session?.unit ?? '');
  const [email, setEmail] = useState(session?.email ?? '');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Common Area Maintenance');
  const [priority, setPriority] = useState<'Normal' | 'Urgent'>('Normal');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isAdmin = session?.role === 'admin';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const inquiry: ResidentInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      unit: unit.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category,
      priority,
      subject: subject.trim(),
      message: message.trim(),
      status: 'Open',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    onAddInquiry(inquiry);
    setSubject('');
    setMessage('');
    setSubmitted(true);
    onNotify('Resident inquiry logged with the Association Office.');
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Association Desk"
        title="Contact Association"
        description="Submit maintenance requests, NOC inquiries, parking questions, or feedback directly to the Management Committee."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl shadow-sm space-y-gutter-md"
        >
          <h2 className="font-headline text-headline-md text-light-primary">
            Submit a Resident Request
          </h2>

          {submitted && (
            <div className="flex items-start gap-2 bg-success-container text-on-success-container px-gutter-md py-gutter-sm rounded font-body text-body-md">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Your request has been saved to the portal tracker. Our office typically responds within 1 working day.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Full Name</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Tower &amp; Unit</span>
              <input
                required
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Tower B · 904"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Phone</span>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98450 00000"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
              >
                <option value="Common Area Maintenance">Common Area Maintenance</option>
                <option value="Parking & Security">Parking &amp; Security</option>
                <option value="Move-In / Move-Out NOC">Move-In / Move-Out NOC</option>
                <option value="Billing & Maintenance Dues">Billing &amp; Maintenance Dues</option>
                <option value="General Feedback">General Feedback</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Priority</span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'Normal' | 'Urgent')}
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
              >
                <option value="Normal">Normal</option>
                <option value="Urgent">Urgent</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface">Subject</span>
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief summary of your request"
              className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface">Message</span>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share relevant floor, location, or timing details..."
              className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            Submit Request
          </button>
        </form>

        {/* Office Info & Submitted Requests */}
        <div className="lg:col-span-5 space-y-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg space-y-gutter-sm">
            <h3 className="font-headline text-title-lg text-light-primary">
              Association Office Hours
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {config.officeHours}
            </p>
            <div className="space-y-2 pt-gutter-sm border-t border-light-outline-variant">
              <a
                href={`tel:${config.officePhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 font-mono text-mono-md text-light-primary hover:underline tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                {config.officePhone}
              </a>
              <a
                href={`mailto:${config.officeEmail}`}
                className="flex items-center gap-2 font-body text-body-md text-light-primary hover:underline"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                {config.officeEmail}
              </a>
            </div>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg space-y-gutter-md">
            <div className="flex items-baseline justify-between">
              <h3 className="font-headline text-title-lg text-light-primary">
                Recent Requests
              </h3>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                {inquiries.length}
              </span>
            </div>
            <div className="space-y-gutter-sm">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {inq.unit} · {inq.createdAt}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-label text-label-sm ${
                        inq.status === 'Resolved'
                          ? 'bg-success-container text-on-success-container'
                          : inq.status === 'In Review'
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-surface-container-highest text-light-on-surface'
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <p className="font-title text-title-md text-light-primary">{inq.subject}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {inq.category}
                  </p>
                  {isAdmin && (
                    <div className="pt-2 flex items-center gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Update status:
                      </span>
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          onUpdateInquiryStatus(
                            inq.id,
                            e.target.value as ResidentInquiry['status']
                          )
                        }
                        className="text-xs rounded border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1"
                      >
                        <option value="Open">Open</option>
                        <option value="In Review">In Review</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
