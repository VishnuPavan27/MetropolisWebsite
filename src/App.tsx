import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeDashboard } from './components/HomeDashboard';
import { LoginModal } from './components/LoginModal';
import { Toast } from './components/Toast';
import { AmenitiesView } from './components/views/AmenitiesView';
import { ApartmentInfoView } from './components/views/ApartmentInfoView';
import { AssociationMembersView } from './components/views/AssociationMembersView';
import { ContactView } from './components/views/ContactView';
import { DocumentsView } from './components/views/DocumentsView';
import { EmergencyContactsView } from './components/views/EmergencyContactsView';
import { LocationView } from './components/views/LocationView';
import { NoticesView } from './components/views/NoticesView';
import { RulesView } from './components/views/RulesView';
import { ServiceProvidersView } from './components/views/ServiceProvidersView';
import type {
  AmenityBooking,
  AuthSession,
  Notice,
  PortalConfig,
  PortalRoute,
  ResidentInquiry,
} from './types/portal';
import {
  loadBookings,
  loadConfig,
  loadInquiries,
  loadNotices,
  loadSession,
  saveBookings,
  saveConfig,
  saveInquiries,
  saveNotices,
  saveSession,
} from './utils/storage';

export default function App() {
  const [route, setRoute] = useState<PortalRoute>('home');
  const [config, setConfig] = useState<PortalConfig>(() => loadConfig());
  const [notices, setNotices] = useState<Notice[]>(() => loadNotices());
  const [bookings, setBookings] = useState<AmenityBooking[]>(() => loadBookings());
  const [inquiries, setInquiries] = useState<ResidentInquiry[]>(() => loadInquiries());
  const [session, setSession] = useState<AuthSession | null>(() => loadSession());
  const [loginOpen, setLoginOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleNavigate = (nextRoute: PortalRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateConfig = (next: PortalConfig) => {
    setConfig(next);
    saveConfig(next);
  };

  const handleAddNotice = (notice: Notice) => {
    const next = [notice, ...notices];
    setNotices(next);
    saveNotices(next);
  };

  const handleDeleteNotice = (id: string) => {
    const next = notices.filter((n) => n.id !== id);
    setNotices(next);
    saveNotices(next);
    setToast('Announcement removed.');
  };

  const handleAddBooking = (booking: AmenityBooking) => {
    const next = [booking, ...bookings];
    setBookings(next);
    saveBookings(next);
  };

  const handleCancelBooking = (id: string) => {
    const next = bookings.filter((b) => b.id !== id);
    setBookings(next);
    saveBookings(next);
    setToast('Reservation cancelled.');
  };

  const handleAddInquiry = (inquiry: ResidentInquiry) => {
    const next = [inquiry, ...inquiries];
    setInquiries(next);
    saveInquiries(next);
  };

  const handleUpdateInquiryStatus = (id: string, status: ResidentInquiry['status']) => {
    const next = inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    setInquiries(next);
    saveInquiries(next);
    setToast(`Request status updated to ${status}.`);
  };

  const handleSignIn = (nextSession: AuthSession) => {
    setSession(nextSession);
    saveSession(nextSession);
    setToast(
      `Signed in as ${nextSession.name} (${
        nextSession.role === 'admin' ? 'Committee Admin' : nextSession.unit
      }).`
    );
  };

  const handleLogout = () => {
    setSession(null);
    saveSession(null);
    setToast('Signed out of portal.');
  };

  const renderActiveView = () => {
    switch (route) {
      case 'apartment-information':
        return (
          <ApartmentInfoView
            config={config}
            session={session}
            onUpdateConfig={handleUpdateConfig}
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'association-members':
        return (
          <AssociationMembersView
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'amenities':
        return (
          <AmenitiesView
            bookings={bookings}
            session={session}
            onAddBooking={handleAddBooking}
            onCancelBooking={handleCancelBooking}
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'rules-regulations':
        return (
          <RulesView onBack={() => handleNavigate('home')} onNotify={setToast} />
        );
      case 'service-providers':
        return (
          <ServiceProvidersView
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'emergency-contacts':
        return (
          <EmergencyContactsView
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'important-documents':
        return (
          <DocumentsView onBack={() => handleNavigate('home')} onNotify={setToast} />
        );
      case 'announcements':
        return (
          <NoticesView
            notices={notices}
            session={session}
            onAddNotice={handleAddNotice}
            onDeleteNotice={handleDeleteNotice}
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'contact-association':
        return (
          <ContactView
            config={config}
            inquiries={inquiries}
            session={session}
            onAddInquiry={handleAddInquiry}
            onUpdateInquiryStatus={handleUpdateInquiryStatus}
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      case 'location-directions':
        return (
          <LocationView
            config={config}
            onBack={() => handleNavigate('home')}
            onNotify={setToast}
          />
        );
      default:
        return (
          <HomeDashboard
            config={config}
            notices={notices}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        activeRoute={route}
        onNavigate={handleNavigate}
        config={config}
        notices={notices}
        session={session}
        onOpenLogin={() => setLoginOpen(true)}
        onLogout={handleLogout}
      />

      {renderActiveView()}

      <Footer config={config} onNavigate={handleNavigate} />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSignIn={handleSignIn}
      />

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
