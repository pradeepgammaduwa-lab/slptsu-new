import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageSquare,
  Pencil,
  Check,
  X,
  CheckCircle2,
  Settings,
} from 'lucide-react';
import type { ContactInfo } from '../types';
import { isSafeHttpUrl } from '../utils/security';
import { useLanguage } from '../context/LanguageContext';
import { UnionLogo } from './UnionLogo';

export interface ContactSectionProps {
  contact: ContactInfo;
  isAdmin: boolean;
  onUpdateContact: (updated: ContactInfo) => void;
}

export interface SiteFooterProps {
  contact: ContactInfo;
  isAdmin: boolean;
  canInlineEdit?: boolean;
  onToggleAdmin: () => void;
  onNavigateRoute: (path: string) => void;
}

export function ContactSection({
  contact,
  isAdmin,
  onUpdateContact,
}: ContactSectionProps) {
  const [editingContact, setEditingContact] = useState(false);
  const [draftContact, setDraftContact] = useState<ContactInfo>(contact);

  const [inquiryName, setInquiryName] = useState('');
  const [inquiryOffice, setInquiryOffice] = useState('');
  const [inquirySubject, setInquirySubject] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const openContactEdit = () => {
    setDraftContact(contact);
    setEditingContact(true);
  };

  const handleSaveContact = (e: FormEvent) => {
    e.preventDefault();
    const safeFacebook = isSafeHttpUrl(draftContact.facebookUrl)
      ? draftContact.facebookUrl.trim()
      : '';
    onUpdateContact({
      ...draftContact,
      officeAddress: draftContact.officeAddress.trim() || 'Colombo 01, Sri Lanka.',
      telephone: draftContact.telephone.trim(),
      email: draftContact.email.trim(),
      facebookUrl: safeFacebook,
      whatsappContact: draftContact.whatsappContact.trim(),
    });
    setEditingContact(false);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setInquiryName('');
    setInquiryOffice('');
    setInquirySubject('');
    setInquiryMessage('');
  };

  const renderValueOrUnset = (val: string, label: string) => {
    if (val) return <span className="text-sm font-semibold text-[#222222]">{val}</span>;
    return (
      <span className="text-xs italic text-neutral-500">
        Official {label} not yet configured — editable via Admin Mode
      </span>
    );
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#F5F5F5]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
                Official Contact Details
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-3">
                අප හා සම්බන්ධ වන්න
              </h2>
              <p className="text-[15px] text-neutral-600 leading-relaxed">
                Reach the headquarters of the Sri Lanka Postal and Telecommunication Service Union
                in Colombo 01. Authorized administrators can configure verified telephone, email,
                and social media channels directly.
              </p>
            </div>

            {isAdmin && !editingContact && (
              <button
                type="button"
                onClick={openContactEdit}
                className="inline-flex items-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors shrink-0 cursor-pointer"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>Edit Contact Details</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Official Directory Card */}
            <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-sm p-6 sm:p-8">
              <div className="pb-5 mb-6 border-b border-neutral-200">
                <h3 className="text-lg font-bold text-[#222222]">
                  {contact.organizationNameEn}
                </h3>
                <p className="text-sm font-semibold text-[#800D1B] mt-1">
                  {contact.organizationNameSi}
                </p>
              </div>

              {editingContact ? (
                <form onSubmit={handleSaveContact} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      Office Address
                    </label>
                    <textarea
                      rows={2}
                      value={draftContact.officeAddress}
                      onChange={(e) =>
                        setDraftContact((prev) => ({ ...prev, officeAddress: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      Telephone Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter official union telephone number"
                      value={draftContact.telephone}
                      onChange={(e) =>
                        setDraftContact((prev) => ({ ...prev, telephone: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Enter official union email address"
                      value={draftContact.email}
                      onChange={(e) =>
                        setDraftContact((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      Facebook Page URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://facebook.com/..."
                      value={draftContact.facebookUrl}
                      onChange={(e) =>
                        setDraftContact((prev) => ({ ...prev, facebookUrl: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      WhatsApp Contact
                    </label>
                    <input
                      type="text"
                      placeholder="Enter official WhatsApp number or channel"
                      value={draftContact.whatsappContact}
                      onChange={(e) =>
                        setDraftContact((prev) => ({ ...prev, whatsappContact: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Save Contact Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingContact(false)}
                      className="inline-flex items-center gap-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-semibold px-4 py-2 rounded-sm cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </form>
              ) : (
                <dl className="divide-y divide-neutral-100">
                  <div id="office-address" className="py-3.5 flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#B51224] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-neutral-500">Office Address</dt>
                      <dd className="text-sm font-semibold text-[#222222] mt-0.5">
                        {contact.officeAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#B51224] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-neutral-500">Telephone Number</dt>
                      <dd className="mt-0.5">
                        {contact.telephone ? (
                          <a
                            href={`tel:${contact.telephone.replace(/\s+/g, '')}`}
                            className="text-sm font-semibold text-[#B51224] hover:underline"
                          >
                            {contact.telephone}
                          </a>
                        ) : (
                          renderValueOrUnset('', 'telephone number')
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#B51224] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-neutral-500">Email Address</dt>
                      <dd className="mt-0.5">
                        {contact.email ? (
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-sm font-semibold text-[#B51224] hover:underline"
                          >
                            {contact.email}
                          </a>
                        ) : (
                          renderValueOrUnset('', 'email address')
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <Globe className="w-4 h-4 text-[#B51224] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-neutral-500">Facebook Page</dt>
                      <dd className="mt-0.5">
                        {contact.facebookUrl ? (
                          <a
                            href={contact.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-[#B51224] hover:underline break-all"
                          >
                            {contact.facebookUrl}
                          </a>
                        ) : (
                          renderValueOrUnset('', 'Facebook page URL')
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3.5">
                    <MessageSquare
                      className="w-4 h-4 text-[#B51224] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-neutral-500">WhatsApp Contact</dt>
                      <dd className="mt-0.5">
                        {renderValueOrUnset(contact.whatsappContact, 'WhatsApp contact')}
                      </dd>
                    </div>
                  </div>
                </dl>
              )}
            </div>

            {/* General Inquiry Form */}
            <div id="contact-form" className="lg:col-span-6 bg-white border border-neutral-200 rounded-sm p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#222222] mb-1">
                General Member &amp; Public Inquiry
              </h3>
              <p className="text-xs text-neutral-500 mb-6">
                Send a general inquiry to the union office. Do not include confidential identity
                numbers or salary records in this message box.
              </p>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Your Name / ඔබගේ නම *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-office"
                      className="block text-xs font-semibold text-[#222222] mb-1.5"
                    >
                      Post Office / Branch / සේවා ස්ථානය
                    </label>
                    <input
                      id="contact-office"
                      type="text"
                      value={inquiryOffice}
                      onChange={(e) => setInquiryOffice(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Subject / විෂය *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={inquirySubject}
                    onChange={(e) => setInquirySubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Message / පණිවිඩය *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-[#B51224] hover:bg-[#800D1B] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors cursor-pointer"
                >
                  Submit Inquiry (Demo Preview)
                </button>

                {inquirySubmitted && (
                  <div className="flex items-start gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Demo confirmation received.</p>
                      <p className="mt-0.5">
                        Backend email dispatch is not yet connected in this preview. For official
                        correspondence, please write directly to The General Secretary / Treasurer,
                        SLPTSU, Colombo 01, Sri Lanka.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
  );
}

/* ---------------------- GLOBAL OFFICIAL FOOTER ---------------------- */
export function SiteFooter({
  contact,
  isAdmin,
  canInlineEdit = false,
  onToggleAdmin,
  onNavigateRoute,
}: SiteFooterProps) {
  const { t } = useLanguage();

  const footerLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/history', label: t.nav.history },
    { path: '/leadership', label: t.nav.leadership },
    { path: '/membership', label: t.nav.membership },
    { path: '/welfare', label: t.nav.welfare },
    { path: '/news', label: t.nav.newsAnnouncements },
    { path: '/documents', label: t.nav.documents },
    { path: '/events', label: t.nav.events },
    { path: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#222222] text-white border-t-4 border-[#B51224] no-print">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Identity */}
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/');
              }}
              className="flex items-center gap-3.5 mb-4 group"
            >
              <UnionLogo size="lg" variant="dark" className="h-14 w-14 sm:h-16 sm:w-16" />
              <div>
                <div className="inline-flex items-center justify-center bg-[#B51224] text-white font-display font-extrabold tracking-wider text-sm px-2.5 py-0.5 rounded-sm mb-1.5">
                  {t.org.shortName}
                </div>
                <p className="text-base sm:text-lg font-bold text-white leading-snug">
                  {t.org.fullName}
                </p>
              </div>
            </a>
            <p className="text-xs text-white/70 mt-1">
              Sri Lanka Postal and Telecommunication Service Union
            </p>
            <p className="text-base font-semibold text-[#F4A3AC] mt-5">
              “එකමුතුව අපගේ ශක්තියයි”
            </p>
          </div>

          {/* All 10 Page Quick Links */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-4">
              {t.homePage.quickLinksEyebrow}
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-white/80">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute(link.path);
                    }}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Channels */}
          <div className="lg:col-span-3 space-y-3 text-xs sm:text-sm text-white/80">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-4">
              Headquarters &amp; Channels
            </h4>
            <p className="font-semibold text-white">SLPTSU Headquarters</p>
            <p>{contact.officeAddress}</p>
            {contact.telephone && (
              <p>
                Tel:{' '}
                <a
                  href={`tel:${contact.telephone.replace(/\s+/g, '')}`}
                  className="underline hover:text-white font-mono"
                >
                  {contact.telephone}
                </a>
              </p>
            )}
            {contact.email && (
              <p>
                Email:{' '}
                <a href={`mailto:${contact.email}`} className="underline hover:text-white">
                  {contact.email}
                </a>
              </p>
            )}

            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              {contact.facebookUrl ? (
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 hover:text-white underline"
                >
                  Facebook
                </a>
              ) : (
                <span className="text-white/45">Facebook (Pending Official URL)</span>
              )}
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              {contact.whatsappContact ? (
                <span className="text-white/90">WhatsApp: {contact.whatsappContact}</span>
              ) : (
                <span className="text-white/45">WhatsApp (Pending Official Contact)</span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Separate Portal Access Row */}
        <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p>
              © {new Date().getFullYear()} Sri Lanka Postal and Telecommunication Service Union
              (SLPTSU). All rights reserved.
            </p>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              |
            </span>
            {/* Discreet, Separate Central Administration Login Access Point */}
            <a
              href="/admin/login"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/admin/login');
              }}
              className="text-white/50 hover:text-white/90 transition-colors underline-offset-4 hover:underline"
            >
              {t.nav.adminPortal}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/member/login"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/member/login');
              }}
              className="inline-flex items-center gap-1.5 text-white bg-[#B51224] hover:bg-[#800D1B] font-semibold px-3.5 py-1.5 rounded-sm transition-colors"
            >
              <span>{t.nav.memberLogin}</span>
            </a>

            {canInlineEdit && (
              <button
                type="button"
                onClick={onToggleAdmin}
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white border border-white/20 hover:border-white/50 px-3 py-1.5 rounded-sm transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAdmin ? 'Exit Inline Edit' : 'Inline Page Edit'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

