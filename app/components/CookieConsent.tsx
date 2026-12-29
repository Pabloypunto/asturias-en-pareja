"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const CONSENT_KEY = "asturias-en-pareja-cookie-consent";
const GA_ID = "G-PH4N7K1G8P";

type Consent = { necessary: true; analytics: boolean };

export default function CookieConsent() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CONSENT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Consent;
        if (parsed.necessary === true && typeof parsed.analytics === "boolean") {
          setConsent(parsed);
          setAnalyticsChoice(parsed.analytics);
        }
      }
    } catch {
      window.localStorage.removeItem(CONSENT_KEY);
    }
    setReady(true);
  }, []);

  function saveConsent(next: Consent) {
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // If storage is unavailable, the current choice still applies for this visit.
    }
    setConsent(next);
    setAnalyticsChoice(next.analytics);
    setShowPreferences(false);
  }

  if (!ready) return null;

  return (
    <>
      {consent?.analytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-consent-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      {!consent && (
        <section className="cookie-notice" aria-label="Configuración de cookies">
          <div className="cookie-notice-copy">
            <span className="cookie-kicker">TU PRIVACIDAD</span>
            <h2>Una cosa antes de seguir.</h2>
            <p>Utilizamos cookies necesarias para el funcionamiento de la web y, si nos das permiso, cookies analíticas de Google Analytics para entender cómo se utiliza esta guía. Puedes aceptar, rechazarlas o elegir tus preferencias.</p>
            <a href="/politica-de-cookies/">Más información sobre las cookies</a>
          </div>
          <div className="cookie-actions">
            <button type="button" className="cookie-button cookie-accept" onClick={() => saveConsent({ necessary: true, analytics: true })}>Aceptar todas</button>
            <button type="button" className="cookie-button cookie-reject" onClick={() => saveConsent({ necessary: true, analytics: false })}>Rechazar analíticas</button>
            <button type="button" className="cookie-text-button" onClick={() => { setAnalyticsChoice(false); setShowPreferences(true); }}>Configurar</button>
          </div>
        </section>
      )}

      {consent && (
        <button type="button" className="cookie-settings-trigger" onClick={() => { setAnalyticsChoice(consent.analytics); setShowPreferences(true); }}>
          Cookies
        </button>
      )}

      {showPreferences && (
        <div className="cookie-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowPreferences(false); }}>
          <section className="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title">
            <span className="cookie-kicker">ASTURIAS EN PAREJA</span>
            <h2 id="cookie-modal-title">Preferencias de cookies</h2>
            <p>Las cookies necesarias permiten que la web funcione. Las analíticas nos ayudan a conocer, de forma agregada, cómo se consulta el contenido.</p>
            <div className="cookie-preference-row">
              <div><strong>Necesarias</strong><small>Imprescindibles para el funcionamiento de la web.</small></div>
              <span className="cookie-always-on">Siempre activas</span>
            </div>
            <label className="cookie-preference-row cookie-toggle-row">
              <div><strong>Analíticas</strong><small>Google Analytics 4 · ID {GA_ID}</small></div>
              <input type="checkbox" checked={analyticsChoice} onChange={(event) => setAnalyticsChoice(event.target.checked)} />
            </label>
            <div className="cookie-modal-actions">
              <button type="button" className="cookie-button cookie-accept" onClick={() => saveConsent({ necessary: true, analytics: analyticsChoice })}>Guardar preferencias</button>
              <button type="button" className="cookie-button cookie-reject" onClick={() => saveConsent({ necessary: true, analytics: false })}>Rechazar analíticas</button>
            </div>
            <button type="button" className="cookie-text-button cookie-close" onClick={() => setShowPreferences(false)}>Cerrar</button>
          </section>
        </div>
      )}
    </>
  );
}
