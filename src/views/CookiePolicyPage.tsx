"use client";

import Link from 'next/link';
import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/CookiePolicyPage.json';

export default function CookiePolicyPage() {
  const { tr, localeHref } = usePageI18n(pageDict);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 1.5rem', color: 'var(--text-primary)', lineHeight: '1.8' }}>
      <Link href={localeHref('/')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: '600' }}>
        {tr('← Back to Home')}
      </Link>

      <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
        {tr('Cookie Policy')}
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
        {tr('Last updated: December 2026')}
      </p>

      <div style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
        <p>
          {tr('This Cookie Policy explains how')}{' '}
          <strong style={{ color: 'var(--text-primary)' }}>FixedAim</strong> (
          <a href="https://fixedaim.com" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
            https://fixedaim.com
          </a>
          ) {tr('uses cookies, browser localStorage, and similar technologies when you visit and use our tools.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('1. What Are Cookies and Local Storage?')}
        </h2>
        <p>
          {tr('Cookies are small text files stored by your web browser when you visit a website. Similarly,')}{' '}
          <code style={{ color: 'var(--neon-cyan)', background: 'rgba(0,245,255,0.08)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>localStorage</code>{' '}
          {tr('is a browser feature that lets websites save preferences and scores locally on your device without sending them to a server.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('2. How FixedAim Uses Local Storage & Functional Data')}
        </h2>
        <p>
          {tr('FixedAim does not require user accounts or login cookies. We use browser storage locally on your device to:')}
        </p>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
          <li>{tr('Remember your selected theme, language, and sound preferences')}</li>
          <li>{tr('Save personal best scores in tools such as the CPS Test, Aim Trainer, Reaction Time Test, and arcade games')}</li>
          <li>{tr('Preserve tool settings such as sensitivity units, target size, or test duration between sessions')}</li>
        </ul>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('3. Third-Party Cookies (Analytics & Advertising)')}
        </h2>
        <p>
          {tr('We may use trusted third-party services that set cookies to measure site traffic and display advertisements:')}
        </p>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
          <li style={{ marginBottom: '0.75rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>Google Analytics:</strong>{' '}
            {tr('Helps us understand aggregate visitor traffic, popular tools, and performance metrics so we can improve the platform.')}
          </li>
          <li>
            <strong style={{ color: 'var(--text-primary)' }}>Google AdSense:</strong>{' '}
            {tr('Displays relevant advertisements to keep FixedAim free for everyone. Google and its partners may use advertising cookies to serve ads based on your prior visits to this or other websites.')}
          </li>
        </ul>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('4. How to Manage or Disable Cookies')}
        </h2>
        <p>
          {tr('You can control, block, or delete cookies and localStorage data at any time through your browser settings. You can also opt out of personalized advertising or analytics tracking using the links below:')}
        </p>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
          <li>
            <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr("Google's Ad Settings & Advertising Policies")}
            </a>
          </li>
          <li>
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr('Google Analytics Opt-out Browser Add-on')}
            </a>
          </li>
          <li>
            <Link href={localeHref('/privacy-policy')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr('Read our Privacy Policy')}
            </Link>
          </li>
        </ul>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('5. Updates to This Cookie Policy')}
        </h2>
        <p>
          {tr('We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or third-party services. Any updates will be posted on this page with a revised update date.')}
        </p>

        <hr style={{ borderColor: 'var(--border)', margin: '2.5rem 0' }} />

        <h2 style={{ color: 'var(--neon-cyan)', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('Contact Us')}
        </h2>
        <p>
          {tr('If you have questions about our use of cookies or local browser storage, please contact us:')}
        </p>

        <div style={{
          background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '12px',
          marginTop: '1rem', border: '1px solid var(--border)'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>
            <strong>{tr('Website:')}</strong>{' '}
            <a href="https://fixedaim.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              fixedaim.com
            </a>
          </p>
          <p style={{ margin: 0, color: 'var(--text-primary)' }}>
            <strong>{tr('Email:')}</strong>{' '}
            <a href="mailto:supportfixedaim@gmail.com" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              supportfixedaim@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
