/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Demo } from './components/Demo';
import { Verifiability } from './components/Verifiability';
import { Security } from './components/Security';
import { ForWhom } from './components/ForWhom';
import { Benefits } from './components/Benefits';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ContactModal, type ContactIntent } from './components/ContactModal';
import { LegalModal, type LegalDocumentType } from './components/LegalModal';
import { CookieConsent } from './components/CookieConsent';
import { CookieSettingsModal } from './components/CookieSettingsModal';
import { loadYandexMetrika } from './lib/metrika';

export type AnalyticsConsent = 'accepted' | 'rejected' | 'unknown';

const CONSENT_STORAGE_KEY = 'ai_legal_cookie_consent';

function getStoredConsent(): AnalyticsConsent {
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === 'accepted' || stored === 'rejected' ? stored : 'unknown';
  } catch {
    return 'unknown';
  }
}

export default function App() {
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null);
  const [legalDocumentType, setLegalDocumentType] = useState<LegalDocumentType | null>(null);
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState<AnalyticsConsent>(getStoredConsent);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (analyticsConsent === 'accepted') {
      loadYandexMetrika();
    }
  }, [analyticsConsent]);

  const rememberTrigger = () => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  };

  const openContactModal = useCallback((intent: ContactIntent) => {
    rememberTrigger();
    setLegalDocumentType(null);
    setIsCookieSettingsOpen(false);
    setContactIntent(intent);
  }, []);

  const openLegalModal = useCallback((documentType: LegalDocumentType) => {
    rememberTrigger();
    setContactIntent(null);
    setIsCookieSettingsOpen(false);
    setLegalDocumentType(documentType);
  }, []);

  const openCookieSettings = useCallback(() => {
    rememberTrigger();
    setContactIntent(null);
    setLegalDocumentType(null);
    setIsCookieSettingsOpen(true);
  }, []);

  const saveAnalyticsConsent = useCallback((consent: Exclude<AnalyticsConsent, 'unknown'>) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
    } catch {
      // Consent remains in memory if localStorage is unavailable.
    }
    setAnalyticsConsent(consent);
    setIsCookieSettingsOpen(false);
  }, []);

  const closeModal = useCallback(() => {
    setContactIntent(null);
    setLegalDocumentType(null);
    setIsCookieSettingsOpen(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onDemoClick={() => openContactModal('demo')} />
      <main className="flex-grow">
        <Hero onDemoClick={() => openContactModal('demo')} />
        <HowItWorks />
        <Demo />
        <Verifiability />
        <Security />
        <ForWhom />
        <Benefits />
        <FAQ />
        <FinalCTA onPilotClick={() => openContactModal('pilot')} />
      </main>
      <Footer
        onDemoClick={() => openContactModal('demo')}
        onLegalClick={openLegalModal}
        onCookieSettingsClick={openCookieSettings}
      />
      {analyticsConsent === 'unknown' && (
        <CookieConsent
          onChoose={saveAnalyticsConsent}
          onPrivacyClick={() => openLegalModal('privacy')}
        />
      )}
      {contactIntent && <ContactModal intent={contactIntent} onClose={closeModal} />}
      {legalDocumentType && (
        <LegalModal documentType={legalDocumentType} onClose={closeModal} />
      )}
      {isCookieSettingsOpen && (
        <CookieSettingsModal
          consent={analyticsConsent}
          onSave={saveAnalyticsConsent}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
