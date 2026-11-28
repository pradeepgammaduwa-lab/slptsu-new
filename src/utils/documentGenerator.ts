import { MEMBERSHIP_REQUIREMENTS } from '../data/unionData';
import type { PublicationItem } from '../types';

export interface DraftApplicationData {
  fullName?: string;
  designation?: string;
  serviceGrade?: string;
  workplace?: string;
  district?: string;
}

export function buildPrintableApplicationHtml(draft?: DraftApplicationData): string {
  const safe = (v?: string) =>
    (v || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return `<!DOCTYPE html>
<html lang="si">
<head>
  <meta charset="UTF-8" />
  <title>SLPTSU Membership Application Form (Placeholder)</title>
  <style>
    body { font-family: "Noto Sans Sinhala", Arial, sans-serif; color: #222222; max-width: 780px; margin: 32px auto; padding: 24px; line-height: 1.6; }
    .header { border-bottom: 3px solid #B51224; padding-bottom: 16px; margin-bottom: 24px; }
    .kicker { font-size: 12px; letter-spacing: 0.08em; color: #800D1B; font-weight: 700; text-transform: uppercase; }
    h1 { font-size: 22px; margin: 6px 0 4px; color: #222222; }
    .sub { font-size: 15px; color: #444444; margin: 0; }
    .notice { background: #F5F5F5; border: 1px solid #D4D4D4; padding: 12px 16px; font-size: 13px; margin-bottom: 24px; }
    .address { border: 1px solid #D4D4D4; padding: 14px 18px; margin-bottom: 24px; font-size: 14px; }
    .field { margin-bottom: 18px; }
    .label { font-size: 13px; font-weight: 600; color: #222222; display: block; margin-bottom: 4px; }
    .line { border-bottom: 1px dotted #555555; min-height: 26px; padding: 4px 2px; font-size: 14px; }
    .footer-sign { display: flex; justify-content: space-between; margin-top: 40px; gap: 32px; }
    .sign-box { flex: 1; }
    .sign-line { border-top: 1px solid #222222; padding-top: 6px; font-size: 13px; margin-top: 40px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="kicker">SLPTSU — Official Application Form Placeholder</div>
    <h1>Sri Lanka Postal and Telecommunication Service Union</h1>
    <p class="sub">ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය — සාමාජිකත්ව අයදුම්පත</p>
  </div>

  <div class="notice">
    <strong>Placeholder Notice:</strong> This printable template is provided as an interim membership application form placeholder and may be replaced with the official union PDF. Complete sensitive personal details offline by hand before posting.
  </div>

  <div class="address">
    <strong>Submit completed and signed form to:</strong><br/>
    The General Secretary / Treasurer,<br/>
    Sri Lanka Postal and Telecommunication Service Union,<br/>
    Colombo 01, Sri Lanka.
  </div>

  <div class="field">
    <span class="label">1. Full Name / සම්පූර්ණ නම</span>
    <div class="line">${safe(draft?.fullName)}</div>
  </div>
  <div class="field">
    <span class="label">2. Designation &amp; Workplace / තනතුර සහ සේවා ස්ථානය</span>
    <div class="line">${safe([draft?.designation, draft?.workplace, draft?.district].filter(Boolean).join(' — '))}</div>
  </div>
  <div class="field">
    <span class="label">3. Current Service Grade and Date of Appointment to That Grade / වර්තමාන සේවා ශ්‍රේණිය සහ පත් වූ දිනය</span>
    <div class="line">${safe(draft?.serviceGrade)}</div>
  </div>
  <div class="field">
    <span class="label">4. Seniority Number / ජ්‍යෙෂ්ඨතා අංකය (Complete offline)</span>
    <div class="line"></div>
  </div>
  <div class="field">
    <span class="label">5. Date of Birth / උපන් දිනය (Complete offline)</span>
    <div class="line"></div>
  </div>
  <div class="field">
    <span class="label">6. National Identity Card Number / ජාතික හැඳුනුම්පත් අංකය (Complete offline)</span>
    <div class="line"></div>
  </div>
  <div class="field">
    <span class="label">7. Service Number &amp; Attached Salary Slip Reference / සේවා අංකය සහ වැටුප් පත්‍රිකාව (Attach copy offline)</span>
    <div class="line"></div>
  </div>

  <div class="footer-sign">
    <div class="sign-box">
      <div class="sign-line">Applicant's Signature / අයදුම්කරුගේ අත්සන</div>
    </div>
    <div class="sign-box">
      <div class="sign-line">Date / දිනය</div>
    </div>
  </div>
</body>
</html>`;
}

export function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadMembershipApplicationPlaceholder(draft?: DraftApplicationData) {
  const html = buildPrintableApplicationHtml(draft);
  triggerFileDownload(html, 'SLPTSU-Membership-Application-Placeholder.html', 'text/html;charset=utf-8');
}

export function downloadPublicationPlaceholder(pub: PublicationItem) {
  if (pub.customBlobUrl) {
    const link = document.createElement('a');
    link.href = pub.customBlobUrl;
    link.download = pub.customFileName || `${pub.title.replace(/\s+/g, '-')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  if (pub.id === 'pub-membership-form') {
    downloadMembershipApplicationPlaceholder();
    return;
  }

  const lines = [
    'SRI LANKA POSTAL AND TELECOMMUNICATION SERVICE UNION (SLPTSU)',
    'ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය',
    '==============================================================',
    `Document Title: ${pub.title}`,
    pub.titleSi ? `Sinhala Title: ${pub.titleSi}` : '',
    `Category: ${pub.category}`,
    `Date: ${pub.date}`,
    '',
    'NOTICE: This file is a demonstration placeholder generated by the SLPTSU web portal.',
    'Authorized union administrators can replace this placeholder by uploading the official PDF via Admin Mode.',
    '',
    'Description:',
    pub.description,
    '',
    'Required Membership Application Checklist Reference:',
    ...MEMBERSHIP_REQUIREMENTS.map((r) => `  ${r.index}. ${r.en}`),
    '',
    'Official Postal Address:',
    'The General Secretary / Treasurer,',
    'Sri Lanka Postal and Telecommunication Service Union,',
    'Colombo 01, Sri Lanka.',
  ].filter(Boolean);

  const safeSlug = pub.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  triggerFileDownload(lines.join('\n'), `${safeSlug || 'slptsu-document'}.txt`, 'text/plain;charset=utf-8');
}
