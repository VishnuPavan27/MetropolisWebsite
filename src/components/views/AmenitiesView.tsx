import { useState, type FormEvent } from 'react';
import { Calendar, Clock, MapPin, Trash2, Users, Waves, X } from 'lucide-react';
import { AMENITIES } from '../../data/seedData';
import type { Amenity, AmenityBooking, AuthSession } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface AmenitiesViewProps {
  bookings: AmenityBooking[];
  session: AuthSession | null;
  onAddBooking: (booking: AmenityBooking) => void;
  onCancelBooking: (id: string) => void;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function AmenitiesView({
  bookings,
  session,
  onAddBooking,
  onCancelBooking,
  onBack,
  onNotify,
}: AmenitiesViewProps) {
  const [selectedAmenity, setSelectedAmenity] = useState<Amenity | null>(null);
  const [residentName, setResidentName] = useState(session?.name ?? '');
  const [unit, setUnit] = useState(session?.unit ?? '');
  const [date, setDate] = useState('2026-12-26');
  const [slot, setSlot] = useState('');
  const [guests, setGuests] = useState(4);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const openBooking = (amenity: Amenity) => {
    setSelectedAmenity(amenity);
    setResidentName(session?.name ?? '');
    setUnit(session?.unit ?? '');
    setSlot(amenity.slots[0] ?? 'Morning Slot');
    setGuests(amenity.bookingRequired ? 10 : 2);
  };

  const handleSubmitBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedAmenity) return;
    const booking: AmenityBooking = {
      id: `bk-${Date.now()}`,
      amenityId: selectedAmenity.id,
      amenityName: selectedAmenity.name,
      residentName: residentName.trim(),
      unit: unit.trim(),
      date,
      slot,
      guests,
      status: selectedAmenity.bookingRequired ? 'Pending' : 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    onAddBooking(booking);
    setSelectedAmenity(null);
    onNotify(`Reservation submitted for ${booking.amenityName} (${booking.date}).`);
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Shared Community Facilities"
        title="Amenities & Slot Booking"
        description="View daily operating hours, resident etiquette rules, and reserve clubhouse halls, rooftop decks, or guest suites."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-xl">
        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {AMENITIES.map((amenity) => (
            <article
              key={amenity.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                {amenity.image && !brokenImages[amenity.id] ? (
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-light-outline-variant bg-light-surface-container-low">
                    <img
                      src={amenity.image}
                      alt={amenity.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [amenity.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] w-full bg-gradient-to-br from-light-surface-container-low to-light-surface-container border-b border-light-outline-variant flex flex-col items-center justify-center gap-2 p-gutter-md text-center">
                    <Waves className="w-9 h-9 text-light-primary/70" aria-hidden="true" />
                    <span className="font-headline text-title-md text-light-primary">
                      {amenity.name}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {amenity.location}
                    </span>
                  </div>
                )}

                <div className="p-gutter-lg space-y-gutter-sm">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline text-title-lg text-light-primary">
                      {amenity.name}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {amenity.summary}
                  </p>

                  <div className="pt-gutter-sm border-t border-light-outline-variant/60 space-y-1.5 font-body text-body-md text-light-on-surface">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>{amenity.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span className="font-mono text-mono-md">{amenity.timings}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                      <span>{amenity.capacity}</span>
                    </p>
                  </div>

                  <ul className="pt-gutter-sm border-t border-light-outline-variant/60 space-y-1 list-disc list-inside font-body text-body-md text-light-on-surface-variant">
                    {amenity.rules.slice(0, 2).map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <footer className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {amenity.bookingRequired ? 'Booking Required' : 'Open Walk-In Access'}
                </span>
                <button
                  type="button"
                  onClick={() => openBooking(amenity)}
                  className="px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm transition-colors duration-150"
                >
                  {amenity.bookingRequired ? 'Reserve Slot' : 'Log Visit'}
                </button>
              </footer>
            </article>
          ))}
        </div>

        {/* Saved Reservations Table */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-gutter-sm">
              <Calendar className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <h2 className="font-headline text-title-lg text-light-primary">
                Scheduled Reservations
              </h2>
            </div>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              {bookings.length} booked
            </span>
          </div>

          {bookings.length === 0 ? (
            <p className="p-gutter-lg font-body text-body-md text-light-on-surface-variant">
              No amenity reservations yet. Select any facility above to book a slot.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <th className="py-3 px-gutter-lg font-label text-label-sm text-light-on-surface-variant">
                      Facility
                    </th>
                    <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant">
                      Resident / Unit
                    </th>
                    <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant">
                      Date &amp; Slot
                    </th>
                    <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant text-right">
                      Guests
                    </th>
                    <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant">
                      Status
                    </th>
                    <th className="py-3 px-gutter-lg font-label text-label-sm text-light-on-surface-variant text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {bookings.map((bk) => (
                    <tr key={bk.id} className="hover:bg-light-surface-container-low/60">
                      <td className="py-3 px-gutter-lg font-title text-title-md text-light-primary">
                        {bk.amenityName}
                      </td>
                      <td className="py-3 px-gutter-md">
                        <span className="block text-light-on-surface">{bk.residentName}</span>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {bk.unit}
                        </span>
                      </td>
                      <td className="py-3 px-gutter-md font-mono text-mono-md tabular-nums">
                        {bk.date} · {bk.slot}
                      </td>
                      <td className="py-3 px-gutter-md font-mono text-mono-md tabular-nums text-right">
                        {bk.guests}
                      </td>
                      <td className="py-3 px-gutter-md">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded font-label text-label-sm ${
                            bk.status === 'Confirmed'
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-light-secondary-container text-light-on-secondary-container'
                          }`}
                        >
                          {bk.status}
                        </span>
                      </td>
                      <td className="py-3 px-gutter-lg text-right">
                        <button
                          type="button"
                          onClick={() => onCancelBooking(bk.id)}
                          aria-label={`Cancel reservation for ${bk.amenityName}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-error hover:bg-light-error-container/50 font-label text-label-sm"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Reservation Modal */}
      {selectedAmenity && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedAmenity(null);
          }}
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-xl p-gutter-xl space-y-gutter-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-label text-label-sm text-light-secondary">Slot Reservation</p>
                <h2 className="font-headline text-headline-md text-light-primary">
                  {selectedAmenity.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAmenity(null)}
                aria-label="Close booking dialog"
                className="p-1 text-light-on-surface-variant hover:text-light-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmitBooking} className="space-y-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Resident Name</span>
                <input
                  required
                  value={residentName}
                  onChange={(e) => setResidentName(e.target.value)}
                  placeholder="Full name"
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
              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface">Date</span>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="rounded border border-light-outline-variant px-3 py-2 font-mono text-mono-md focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-on-surface">Guests</span>
                  <input
                    required
                    type="number"
                    min={1}
                    max={65}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value) || 1)}
                    className="rounded border border-light-outline-variant px-3 py-2 font-mono text-mono-md focus:border-light-primary focus:outline-none"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Time Slot</span>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md bg-light-surface-container-lowest focus:border-light-primary focus:outline-none"
                >
                  {selectedAmenity.slots.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="w-full py-gutter-sm px-gutter-lg rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
              >
                Confirm Reservation Request
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
