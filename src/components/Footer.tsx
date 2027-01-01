"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useLang } from '../contexts/LanguageContext';

const mouseIcon = '/gun-pfp.png';

export default function Footer() {
  const { t, localeHref } = useLang();

  return (
    <footer className="main-footer" style={{
      background: '#FFE033',
      borderTop: '3px solid #000000',
      position: 'relative',
      zIndex: 1,
      marginTop: 'auto',
      width: '100%',
      boxSizing: 'border-box',
      color: '#000000',
      padding: '3.5rem 2rem 2rem'
    }}>
      {/* Brand Header Banner */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto 2.25rem auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
        borderBottom: '2px solid #000000',
        paddingBottom: '1.75rem'
      }}>
        <div style={{ maxWidth: '580px' }}>
          <Link href={localeHref('/')} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
            background: '#FFFFFF',
            border: '3px solid #000000',
            boxShadow: '4px 4px 0 0 #000000',
            padding: '6px 12px',
            marginBottom: '0.85rem',
          }}>
            <div style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src={mouseIcon} alt="Logo" width={32} height={32} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <span style={{
              fontWeight: '900',
              fontSize: '1.35rem',
              color: '#000000',
              fontFamily: "'Public Sans', 'Barlow Condensed', sans-serif",
              letterSpacing: '-0.02em',
              textTransform: 'uppercase'
            }}>
              FIXED AIM.
            </span>
          </Link>
          <p translate="no" style={{ color: '#1E272E', fontSize: '0.95rem', fontWeight: 600, lineHeight: '1.6', margin: 0 }}>
            {t.footer.tagline}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <a href="https://x.com/fixedaim" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="FixedAim on X">𝕏</a>
          <a href="https://discord.gg/fixedaim" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="FixedAim Discord">💬</a>
          <a href="https://youtube.com/@fixedaim" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="FixedAim YouTube">▶</a>
          <Link href={localeHref('/contact')} className="social-btn" aria-label="Contact FixedAim">✉️</Link>
        </div>
      </div>

      {/* 6 Balanced Column Navigation Grid */}
      <div className="footer-nav-grid" style={{ maxWidth: '1200px', margin: '0 auto 2.5rem auto' }}>

        {/* 1. KEYBOARD */}
        <div>
          <p className="footer-col-title" style={{ marginTop: 0 }}>KEYBOARD</p>
          <ul className="footer-col-list">
            {[
              { to: '/keyboard', label: 'All Keyboard Tools' },
              { to: '/keyboard-packet-loss', label: 'Keyboard Packet Loss' },
              { to: '/key-visualizer', label: 'Key Visualizer' },
              { to: '/spacebar', label: 'Spacebar Counter' },
              { to: '/accuracy', label: 'Accuracy Test' },
              { to: '/keyboard-latency', label: 'Keyboard Latency Test' }
            ].map(l => (
              <li key={l.to}><Link href={localeHref(l.to)} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* 2. MOUSE */}
        <div>
          <p className="footer-col-title" style={{ marginTop: 0 }}>MOUSE</p>
          <ul className="footer-col-list">
            {[
              { to: '/mouse', label: 'All Mouse Tools' },
              { to: '/mouse-packet-loss', label: 'Mouse Packet Loss' },
              { to: '/double-click', label: 'Double Click Test' },
              { to: '/scroll-test', label: 'Scroll Wheel Test' },
              { to: '/mouse-accuracy', label: 'Mouse Accuracy' },
              { to: '/mouse-sensitivity', label: 'Mouse Sensitivity' },
              { to: '/cps-rush', label: 'CPS Rush' }
            ].map(l => (
              <li key={l.to}><Link href={localeHref(l.to)} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* 3. AIM & REACTION */}
        <div>
          <p className="footer-col-title" style={{ marginTop: 0 }}>AIM &amp; REACTION</p>
          <ul className="footer-col-list">
            {[
              { to: '/aim', label: 'Aim & Reflex Hub' },
              { to: '/aim-trainer', label: '2D Aim Trainer' },
              { to: '/3d-aim-trainer', label: '3D Aim Trainer' },
              { to: '/reaction-time', label: 'Reaction Time Test' },
              { to: '/f1-reaction', label: 'F1 Reaction Test' },
              { to: '/edpi-calculator', label: 'eDPI Calculator' }
            ].map(l => (
              <li key={l.to}><Link href={localeHref(l.to)} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* 4. GAMES */}
        <div>
          <p className="footer-col-title" style={{ marginTop: 0 }}>GAMES</p>
          <ul className="footer-col-list">
            {[
              { to: '/games', label: 'All Games Center' },
              { to: '/space-defense', label: 'Space Defense' },
              { to: '/voyager-game', label: 'Voyager Game' },
              { to: '/space-waves', label: 'Space Waves' },
              { to: '/apm-drill', label: 'APM Drill' }
            ].map(l => (
              <li key={l.to}><Link href={localeHref(l.to)} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* 5. BENCHMARK */}
        <div>
          <p className="footer-col-title" style={{ marginTop: 0 }}>BENCHMARK</p>
          <ul className="footer-col-list">
            {[
              { to: '/benchmark', label: 'Benchmark Hub' },
              { to: '/internet-speed', label: 'Internet Speed Test' },
              { to: '/memory-test', label: 'Memory Test' },
              { to: '/blog', label: 'Gaming Blog' }
            ].map(l => (
              <li key={l.to}><Link href={localeHref(l.to)} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* 6. DEVICE TEST */}
        <div>
          <p className="footer-col-title" style={{ marginTop: 0 }}>DEVICE TEST</p>
          <ul className="footer-col-list">
            {[
              { to: '/device', label: 'Device Test Hub' },
              { to: '/hz-test', label: 'Screen Refresh Rate (Hz)' },
              { to: '/speaker-test', label: 'Speaker Test Online' },
              { to: '/dead-pixel-test', label: 'Dead Pixel Test' }
            ].map(l => (
              <li key={l.to}><Link href={localeHref(l.to)} className="footer-link">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div translate="no" style={{ borderTop: '2px solid #000000', paddingTop: '1.25rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontWeight: 700, fontSize: '0.88rem' }}>
        <p style={{ margin: 0, color: '#000000' }}>© 2027 FixedAim — {t.footer.rights}</p>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link href={localeHref('/about-us')} style={{ color: '#000000', textDecoration: 'none' }} className="footer-link">{t.footer.about}</Link>
          <Link href={localeHref('/privacy-policy')} style={{ color: '#000000', textDecoration: 'none' }} className="footer-link">{t.footer.privacy}</Link>
          <Link href={localeHref('/cookie-policy')} style={{ color: '#000000', textDecoration: 'none' }} className="footer-link">{t.footer.cookies}</Link>
          <Link href={localeHref('/disclaimer')} style={{ color: '#000000', textDecoration: 'none' }} className="footer-link">{t.footer.disclaimer}</Link>
          <Link href={localeHref('/terms')} style={{ color: '#000000', textDecoration: 'none' }} className="footer-link">{t.footer.terms}</Link>
          <Link href={localeHref('/contact')} style={{ color: '#000000', textDecoration: 'none' }} className="footer-link">{t.footer.contact}</Link>
        </div>
        <p style={{ margin: 0, color: '#000000' }}>{t.footer.builtFor}</p>
      </div>
    </footer>
  );
}
