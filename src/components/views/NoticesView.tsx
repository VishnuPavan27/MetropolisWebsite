import { useState, type FormEvent } from 'react';
import {
  ArrowUpDown,
  Calendar,
  Droplets,
  Megaphone,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import type { AuthSession, Notice, NoticePriority } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface NoticesViewProps {
  notices: Notice[];
  session: AuthSession | null;
  onAddNotice: (notice: Notice) => void;
  onDeleteNotice: (id: string) => void;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

const PRIORITIES: ('All' | NoticePriority)[] = ['All', 'Urgent', 'Important', 'Normal'];

function getPriorityStyle(priority: NoticePriority) {
  switch (priority) {
    case 'Urgent':
      return 'bg-light-error-container text-light-on-error-container';
    case 'Important':
      return 'bg-light-secondary-container text-light-on-secondary-container';
    default:
      return 'bg-light-surface-container text-light-on-surface';
  }
}

function NoticeIcon({ iconKey }: { iconKey: Notice['iconKey'] }) {
  const cls = 'w-4 h-4 text-light-primary shrink-0';
  switch (iconKey) {
    case 'water':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'event':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'elevator':
      return <ArrowUpDown className={cls} aria-hidden="true" />;
    case 'power':
      return <Zap className={cls} aria-hidden="true" />;
    case 'security':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    default:
      return <Megaphone className={cls} aria-hidden="true" />;
  }
}

export function NoticesView({
  notices,
  session,
  onAddNotice,
  onDeleteNotice,
  onBack,
  onNotify,
}: NoticesViewProps) {
  const [priorityFilter, setPriorityFilter] = useState<'All' | NoticePriority>('All');
  const [query, setQuery] = useState('');
  const [showCompose, setShowCompose] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Community Guidelines');
  const [priority, setPriority] = useState<NoticePriority>('Normal');
  const [summary, setSummary] = useState('');
  const [details, setDetails] = useState('');

  const isAdmin = session?.role === 'admin';

  const q = query.trim().toLowerCase();
  const filtered = notices.filter((n) => {
    const pOk = priorityFilter === 'All' || n.priority === priorityFilter;
    const tOk =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q) ||
      n.details.toLowerCase().includes(q);
    return pOk && tOk;
  });

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    const iconKey: Notice['iconKey'] = category.toLowerCase().includes('water')
      ? 'water'
      : category.toLowerCase().includes('meeting')
      ? 'event'
      : category.toLowerCase().includes('lift')
      ? 'elevator'
      : category.toLowerCase().includes('power')
      ? 'power'
      : category.toLowerCase().includes('security')
      ? 'security'
      : 'community';

    const notice: Notice = {
      id: `n-${Date.now()}`,
      title: title.trim(),
      category,
      priority,
      summary: summary.trim(),
      details: details.trim() || summary.trim(),
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      issuedBy: session?.name ?? 'Association Office',
      iconKey,
    };
    onAddNotice(notice);
    setTitle('');
    setSummary('');
    setDetails('');
    setShowCompose(false);
    onNotify('New community announcement published.');
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Official Notice Board"
        title="Announcements & Notices"
        description="Stay informed on water tank cleaning, elevator servicing, DG backup tests, meetings, and seasonal community notices."
        onBack={onBack}
        action={
          isAdmin ? (
            <button
              type="button"
              onClick={() => setShowCompose(true)}
              className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Post New Notice
            </button>
          ) : undefined
        }
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-lg">
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-container border border-light-outline-variant rounded-md">
            {PRIORITIES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriorityFilter(p)}
                className={`px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors duration-150 ${
                  priorityFilter === p
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {p === 'All' ? 'All Notices' : p}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notices..."
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-4 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        {/* Compose Form (Admin) */}
        {showCompose && isAdmin && (
          <form
            onSubmit={handlePublish}
            className="bg-light-surface-container-lowest border border-accent rounded-md p-gutter-lg shadow-sm space-y-gutter-md"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-primary">
                Publish New Announcement
              </h2>
              <button
                type="button"
                onClick={() => setShowCompose(false)}
                aria-label="Close notice composer"
                className="p-1 text-light-on-surface-variant hover:text-light-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-1 md:col-span-2">
                <span className="font-label text-label-sm text-light-on-surface">Notice Title</span>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Scheduled Fire Drill — Tower C"
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Priority</span>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as NoticePriority)}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md bg-light-surface-container-lowest"
                >
                  <option value="Urgent">Urgent</option>
                  <option value="Important">Important</option>
                  <option value="Normal">Normal</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md bg-light-surface-container-lowest md:max-w-sm"
              >
                <option value="Water Supply Updates">Water Supply Updates</option>
                <option value="Important Meetings">Important Meetings</option>
                <option value="Lift Maintenance Notices">Lift Maintenance Notices</option>
                <option value="Power & Backup">Power &amp; Backup</option>
                <option value="Security & Parking">Security &amp; Parking</option>
                <option value="Community Guidelines">Community Guidelines</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Short Summary</span>
              <input
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="One-line summary displayed on the dashboard card"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">Full Details</span>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Timings, affected towers, and instructions for residents"
                className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
              />
            </label>
            <div className="flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setShowCompose(false)}
                className="px-gutter-md py-1.5 rounded border border-light-outline-variant font-label text-label-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Publish Notice
              </button>
            </div>
          </form>
        )}

        {/* Notice Board List */}
        <div className="space-y-gutter-md">
          {filtered.map((notice) => (
            <article
              key={notice.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm space-y-gutter-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded font-label text-label-sm ${getPriorityStyle(
                      notice.priority
                    )}`}
                  >
                    {notice.priority}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                    <NoticeIcon iconKey={notice.iconKey} />
                    {notice.category}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {notice.date}
                  </span>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => onDeleteNotice(notice.id)}
                      aria-label={`Delete notice ${notice.title}`}
                      className="p-1.5 rounded text-light-error hover:bg-light-error-container/50"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              <h2 className="font-headline text-title-lg text-light-primary">{notice.title}</h2>
              <p className="font-body text-body-lg text-light-on-surface max-w-3xl">
                {notice.details}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant/60">
                Issued by: {notice.issuedBy}
              </p>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No announcements match your current filter.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
