"use client";

import Link from 'next/link';
import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/DisclaimerPage.json';

export default function DisclaimerPage() {
  const { tr, localeHref } = usePageI18n(pageDict);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 1.5rem', color: 'var(--text-primary)', lineHeight: '1.8' }}>
      <Link href={localeHref('/')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: '600' }}>
        {tr('← Back to Home')}
      </Link>

      <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
        {tr('Disclaimer')}
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
        {tr('Last updated: December 2026')}
      </p>

      <div style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
        <p>
          {tr('The information, diagnostics, and interactive tools provided on')}{' '}
          <strong style={{ color: 'var(--text-primary)' }}>FixedAim</strong> (
          <a href="https://fixedaim.com" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
            https://fixedaim.com
          </a>
          ) {tr('are offered in good faith for general informational, educational, and entertainment purposes only. By using this website, you acknowledge and agree to the terms of this Disclaimer.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('1. Diagnostic & Measurement Accuracy')}
        </h2>
        <p>
          {tr('All browser-based tests — including CPS, reaction time, keyboard latency, screen refresh rate (Hz), mouse polling, eDPI/sensitivity conversions, and internet speed tests — depend on your operating system, browser engine, display hardware, background processes, and network conditions. While we strive for high precision, FixedAim does not guarantee laboratory-grade accuracy and should not be used as a substitute for certified hardware testing equipment or medical/ergonomic evaluations.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('2. No Professional or Health Advice')}
        </h2>
        <p>
          {tr('Any articles, guides, or tips on FixedAim regarding clicking techniques, ergonomics, wrist posture, or gaming performance are for general guidance only and do not constitute medical or professional advice. Always take regular breaks and consult a qualified healthcare professional if you experience hand, wrist, or eye strain.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('3. Game Names & Trademarks')}
        </h2>
        <p>
          {tr('References to third-party video games, hardware brands, or esports titles (such as Valorant, Counter-Strike 2, Apex Legends, Minecraft, or Formula 1) are used solely for sensitivity conversion compatibility and educational context. FixedAim is an independent platform and is not affiliated with, endorsed by, or sponsored by any game publisher or hardware manufacturer.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('4. External Links & Third-Party Advertisements')}
        </h2>
        <p>
          {tr('FixedAim may display advertisements through third-party networks such as Google AdSense or link to external websites. We do not control, endorse, or assume responsibility for the accuracy, privacy practices, or content of any third-party sites or advertised products.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('5. Limitation of Liability')}
        </h2>
        <p>
          {tr('Under no circumstances shall FixedAim or its operators be liable for any direct, indirect, incidental, or consequential loss or damage arising from your use of our tools, reliance on test results, or inability to access the website.')}
        </p>

        <hr style={{ borderColor: 'var(--border)', margin: '2.5rem 0' }} />

        <h2 style={{ color: 'var(--neon-cyan)', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('Contact Us')}
        </h2>
        <p>
          {tr('If you have questions regarding this Disclaimer or wish to report an issue, please contact us:')}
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
          <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>
            <strong>{tr('Email:')}</strong>{' '}
            <a href="mailto:supportfixedaim@gmail.com" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              supportfixedaim@gmail.com
            </a>
          </p>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            <strong>{tr('Legal Pages:')}</strong>{' '}
            <Link href={localeHref('/privacy-policy')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr('Privacy Policy')}
            </Link>
            {' · '}
            <Link href={localeHref('/cookie-policy')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr('Cookie Policy')}
            </Link>
            {' · '}
            <Link href={localeHref('/terms')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr('Terms of Service')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
