import React from 'react';
import Link from 'next/link';

export function SeoFooter() {
  return (
    <footer
      className="border-t px-4 py-10 text-sm"
      style={{
        borderColor: 'var(--border-light)',
        background: 'var(--surface-bg)',
        color: 'var(--text-muted)',
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <img
              src="/images/aisa-mark.png"
              alt="AISA™ Logo"
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="text-base font-extrabold tracking-tight" style={{ color: 'var(--text-dark)' }}>
              AISA™
            </span>
          </Link>
          <p className="text-xs leading-relaxed">
            AISA™ (aisa24.com) is your unified AI assistant and AI Mall marketplace—connecting
            multilingual AI chat, workflow automation, and specialized AI agents on Web, Android, and iOS.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-dark)' }}>
            Platform
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/chat" className="hover:underline">Explore AISA™ App</Link></li>
            <li><Link href="/features" className="hover:underline">Features</Link></li>
            <li><Link href="/marketplace" className="hover:underline">AI Mall Marketplace</Link></li>
            <li><Link href="/plans" className="hover:underline">Plans &amp; Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-dark)' }}>
            Flagship Agents
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/marketplace/aisa" className="hover:underline">AISA™ Assistant</Link></li>
            <li><Link href="/marketplace/ai-legal" className="hover:underline">AI Legal</Link></li>
            <li><Link href="/marketplace/uwo-connect" className="hover:underline">UWO Connect</Link></li>
            <li><Link href="/marketplace/ai-education" className="hover:underline">AI Education</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-dark)' }}>
            Resources & Legal
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about" className="hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
            <li><Link href="/help" className="hover:underline">Help &amp; FAQ</Link></li>
            <li><Link href="/privacy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:underline">Terms of Service</Link></li>
            <li><Link href="/cookies" className="hover:underline">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>

      <div
        className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-2 border-t pt-6 text-xs sm:flex-row"
        style={{ borderColor: 'var(--border-light)' }}
      >
        <p>© {new Date().getFullYear()} AISA™ — Unified Web Options (aisa24.com). All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a
            href="https://play.google.com/store/apps/details?id=com.uwo.aisa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Google Play
          </a>
          <a
            href="https://apps.apple.com/in/app/aisa/id6779135418"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            App Store
          </a>
        </div>
      </div>
    </footer>
  );
}

