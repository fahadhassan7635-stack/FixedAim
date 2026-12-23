"use client";

import Link from 'next/link';
import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/AboutUsPage.json';

export default function AboutUsPage() {
  const { tr, localeHref } = usePageI18n(pageDict);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 1.5rem', color: 'var(--text-primary)', lineHeight: '1.8' }}>
      <Link href={localeHref('/')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: '600' }}>
        {tr('← Back to Home')}
      </Link>

      <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
        {tr('About Us')}
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
        {tr('Precision Browser Diagnostics & Gaming Skill Lab')}
      </p>

      <div style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
        <p>
          <strong style={{ color: 'var(--text-primary)' }}>FixedAim</strong> (
          <a href="https://fixedaim.com" style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
            https://fixedaim.com
          </a>
          ) {tr('is a free, browser-based gaming diagnostics and aim training platform built for competitive players, hardware enthusiasts, and everyday users. Our goal is to provide fast, accurate, zero-download tools that run directly in your browser.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('1. Our Mission')}
        </h2>
        <p>
          {tr('Players should not have to install heavy software, create accounts, or pay for subscriptions just to test their mouse switches, measure keyboard latency, or warm up their FPS aim. FixedAim brings esports-grade diagnostic utilities and skill trainers into a clean, instant web experience accessible on desktop and mobile devices.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('2. What We Offer')}
        </h2>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{tr('Mouse & Clicking Diagnostics:')}</strong>{' '}
            {tr('CPS Test, Double Click Fault Detector, Scroll Speed Test, Mouse Accuracy, and Sensitivity Converter.')}
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{tr('Keyboard & Typing Tools:')}</strong>{' '}
            {tr('Typing Speed (WPM) Test, 104-Key Visualizer, NKRO Ghosting Check, Spacebar Counter, and Keyboard Latency Test.')}
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{tr('Aim & Reaction Training:')}</strong>{' '}
            {tr('2D Aim Trainer, 3D FPS Aim Trainer, Reaction Time Test, F1 Lights-Out Reaction, and eDPI Calculator.')}
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{tr('Skill Games & Benchmarks:')}</strong>{' '}
            {tr('APM Drill, CPS Rush, Space Defense, Memory Test, Screen Refresh Rate (Hz), Dead Pixel Test, Speaker Test, and Internet Speed Test.')}
          </li>
        </ul>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('3. Privacy-First & Zero Sign-Up')}
        </h2>
        <p>
          {tr('Every tool on FixedAim works without registration or login. Personal preferences and high scores are stored locally in your own browser so your sessions stay fast, lightweight, and private.')}
        </p>

        <h2 style={{ color: 'var(--neon-cyan)', marginTop: '2.5rem', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('4. Built for a Global Community')}
        </h2>
        <p>
          {tr('FixedAim supports 14 languages with localized interfaces and guides so gamers worldwide can benchmark peripherals, improve muscle memory, and diagnose hardware issues in their preferred language.')}
        </p>

        <hr style={{ borderColor: 'var(--border)', margin: '2.5rem 0' }} />

        <h2 style={{ color: 'var(--neon-cyan)', fontSize: '1.3rem', fontWeight: '700' }}>
          {tr('Contact Us')}
        </h2>
        <p>
          {tr('Have feedback, a bug report, or a feature suggestion? Reach out to our team anytime.')}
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
            <strong>{tr('Contact Page:')}</strong>{' '}
            <Link href={localeHref('/contact')} style={{ color: 'var(--neon-cyan)', textDecoration: 'none' }}>
              {tr('Send us a message')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
