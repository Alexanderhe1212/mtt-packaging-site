'use client';
import { useEffect, useRef, useState } from 'react';

import { useBrowserReady } from './useBrowserReady';

// A prior GA-only choice must not silently authorize session recordings.
const STORAGE_KEY = 'mtt_cookie_consent_v2';

export default function CookieConsent() {
  return useBrowserReady() ? <BrowserConsent /> : null;
}

function BrowserConsent() {
  const [stored] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  });
  const gpc = Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl);
  const privacySignal = gpc;
  const [visible, setVisible] = useState(!stored);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(stored === 'granted' && !gpc);
  const banner = useRef<HTMLDivElement>(null);
  const initialChoice = useRef(analyticsEnabled);
  const fromFooter = useRef<HTMLButtonElement | null>(null);
  const nextFocus = useRef<'preferences' | 'manage' | null>(null);

  // Fixed controls must not hide the final lines of a page or focused form fields.
  useEffect(() => {
    const el = banner.current;
    if (!visible || !el) return;
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--consent-height', Math.ceil(el.getBoundingClientRect().height) + 'px');
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(el);
    window.addEventListener('resize', measure);
    const keepVisible = (event:FocusEvent) => {
      const target=event.target;
      if(!(target instanceof HTMLElement)||el.contains(target)||!target.matches(':focus-visible'))return;
      const bounds=target.getBoundingClientRect();
      if(bounds.bottom>el.getBoundingClientRect().top-6&&bounds.height<window.innerHeight){
        target.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'});
      }
    };
    document.addEventListener('focusin',keepVisible);
    return () => {
      document.removeEventListener('focusin',keepVisible);
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      root.style.removeProperty('--consent-height');
    };
  }, [visible, showPrefs]);

  useEffect(() => {
    if (!visible || !nextFocus.current) return;
    const target = nextFocus.current === 'preferences' ? '#cookie-choices-heading' : '.cookie-btn-manage';
    const node = banner.current?.querySelector<HTMLElement>(target);
    nextFocus.current = null;
    if (node && banner.current) {
      banner.current.scrollTop = showPrefs ? 0 : banner.current.scrollHeight;
      node.focus({preventScroll:true});
    }
  }, [visible, showPrefs]);

  useEffect(() => {
    if (stored === 'granted' && !gpc) {
      if (typeof window !== 'undefined' && 'mttGrantAnalytics' in window) {
        (window as unknown as { mttGrantAnalytics: () => void }).mttGrantAnalytics();
      }
    }


    const reopen = () => {
      fromFooter.current = document.querySelector<HTMLButtonElement>('.footer-cookie-btn');
      nextFocus.current = 'preferences';
      setVisible(true);
      setShowPrefs(true);
      const heading = banner.current?.querySelector<HTMLElement>('#cookie-choices-heading');
      if (heading) {
        nextFocus.current = null;
        heading.focus();
      }
    };
    const syncChoice = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      initialChoice.current = event.newValue === 'granted' && !gpc;
      setAnalyticsEnabled(initialChoice.current);
      if (event.newValue !== 'granted') (window as unknown as { mttRevokeAnalytics?: () => void }).mttRevokeAnalytics?.();
    };
    window.addEventListener('reopen-cookie-consent', reopen);
    window.addEventListener('storage', syncChoice);
    return () => { window.removeEventListener('reopen-cookie-consent', reopen); window.removeEventListener('storage', syncChoice); };
  }, [stored, gpc]);

  const close = () => {
    setVisible(false);
    setShowPrefs(false);
    fromFooter.current?.focus({preventScroll:true});
    fromFooter.current = null;
  };
  const back = () => {
    setAnalyticsEnabled(initialChoice.current);
    nextFocus.current = 'manage';
    setShowPrefs(false);
  };

  const accept = () => {
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) { reject(); return; }
    try { localStorage.setItem(STORAGE_KEY, 'granted'); } catch { /* Storage optional. */ }
    initialChoice.current = true;
    setAnalyticsEnabled(true);
    if (typeof window !== 'undefined' && 'mttGrantAnalytics' in window) {
      (window as unknown as { mttGrantAnalytics: () => void }).mttGrantAnalytics();
    }
    close();
  };

  const reject = () => {
    try { localStorage.setItem(STORAGE_KEY, 'denied'); } catch { /* Storage optional. */ }
    initialChoice.current = false;
    setAnalyticsEnabled(false);
    (window as unknown as { mttRevokeAnalytics?: () => void }).mttRevokeAnalytics?.();
    close();
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner" ref={banner} role="dialog" aria-label="Cookie consent" onKeyDown={event=>{
      if(event.key!=='Escape'||!showPrefs)return;
      event.preventDefault();
      if(fromFooter.current){
        setAnalyticsEnabled(initialChoice.current);
        close();
      }else back();
    }}>
      {!showPrefs ? (
        <>
          <div className="cookie-banner-text">
            <b>Your Privacy Choices</b>
            <p>With your permission, Google Analytics measures visits and Microsoft Clarity records browsing interactions. Enquiry content is masked; advertising stays off. <a href="/cookie-policy">Cookie Policy</a> · <a href="/privacy-policy">Privacy Policy</a></p>
            {privacySignal && <p>Your browser privacy signal is enabled. Analytics stays off.</p>}
          </div>
          <div className="cookie-banner-actions">
            {!privacySignal && <button className="cookie-btn cookie-btn-accept" onClick={accept}>Accept Analytics</button>}
            <button className="cookie-btn cookie-btn-reject" onClick={reject}>Reject Non-Essential</button>
            <button className="cookie-btn cookie-btn-manage" onClick={() => { nextFocus.current = 'preferences'; setShowPrefs(true); }}>Manage Preferences</button>
          </div>
        </>
      ) : (
        <div className="cookie-prefs">
          <b tabIndex={-1} id="cookie-choices-heading">Cookie Preferences</b>
          <div className="cookie-pref-row">
            <div><b>Strictly Necessary</b><p>Required for the website to function. Cannot be disabled.</p></div>
            <span className="cookie-pref-status">Always On</span>
          </div>
          <div className="cookie-pref-row">
            <div><b>Analytics</b><p>Google Analytics and Microsoft Clarity help us improve the website. You can withdraw at any time. If you re-enable analytics after withdrawal, session recording resumes on your next eligible page visit. <a href="/cookie-policy">Details</a></p></div>
            <button className={`cookie-toggle${analyticsEnabled ? ' cookie-toggle-on' : ''}`} onClick={() => setAnalyticsEnabled(!analyticsEnabled)} aria-label="Analytics" aria-pressed={analyticsEnabled} disabled={privacySignal}>
              {analyticsEnabled ? 'On' : 'Off'}
            </button>
          </div>
          {privacySignal && <p>Your browser privacy signal keeps analytics off.</p>}
          <div className="cookie-prefs-actions">
            <button className="cookie-btn cookie-btn-accept" onClick={analyticsEnabled ? accept : reject}>Save Preferences</button>
            <button className="cookie-btn cookie-btn-manage" onClick={back}>Back</button>
          </div>
        </div>
      )}
    </div>
  );
}
