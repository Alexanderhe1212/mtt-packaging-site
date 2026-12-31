'use client';

import { useEffect, useRef, useState } from 'react';
import MTTMonogram from './MTTMonogram';

const CONTACT_EMAIL = 'info@mttpackaging.com';
const RAIL_DISMISSED_KEY = 'mtt_quick_rail_dismissed_v1';

export default function HugoContactWidget({
  hasIntroVideo,
  whatsappNumber,
  onProjectCheck,
}: {
  hasIntroVideo: boolean;
  whatsappNumber: string;
  onProjectCheck: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [railDismissed, setRailDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(RAIL_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [emailState, setEmailState] = useState<'idle'|'copied'|'manual'>('idle');
  const copyRun = useRef(0);
  const copiedEmail = emailState === 'copied';
  const [pageContext, setPageContext] = useState<{ path: string; title: string }>({
    path: '/',
    title: '',
  });

  const video = useRef<HTMLVideoElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const close = () => {
    ++copyRun.current;
    setEmailState('idle');
    setOpen(false);
    launcher.current?.focus();
  };

  useEffect(() => {
    const updateContext = () => {
      const cleanTitle = (document.title || '')
        .replace(/\s*\|\s*MTT(?:\s+Packaging)?$/i, '')
        .trim();
      setPageContext({
        path: window.location.pathname || '/',
        title: cleanTitle,
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 160 && !!document.querySelector(".studio-page"));
        ticking = false;
      });
    };

    const initFrame = window.requestAnimationFrame(() => {
      updateContext();
      setScrolled(window.scrollY > 160 && !!document.querySelector(".studio-page"));
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', updateContext);
    return () => {
      window.cancelAnimationFrame(initFrame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', updateContext);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    if (document.activeElement === launcher.current) closeButton.current?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [open]);

  const copyEmail = async () => {
    const run = ++copyRun.current;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      if (run !== copyRun.current) return;
      setEmailState('copied');
      window.setTimeout(() => {
        if (run === copyRun.current) setEmailState('idle');
      }, 2000);
    } catch {
      if (run !== copyRun.current) return;
      setEmailState('manual');
      setOpen(true);
    }
  };

  const dismissRail = () => {
    setRailDismissed(true);
    try {
      sessionStorage.setItem(RAIL_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
  };

  const isFormPage =
    pageContext.path.startsWith('/request-a-quote') ||
    pageContext.path.startsWith('/thank-you');

  const whatsappText =
    pageContext.path && pageContext.path !== '/' && pageContext.title
      ? `Hi Hugo, I'm viewing "${pageContext.title}" (https://mttpackaging.com${pageContext.path}) and would like to discuss a custom packaging project.`
      : 'Hi Hugo, I found MTT Packaging online and would like to discuss a custom packaging project.';

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;
  const showQuickRail = scrolled && !open && !railDismissed && !isFormPage;

  return (
    <aside className="hugo-widget" aria-label="Quick contact">
      <span className="mtt-sr-only" role="status">{copiedEmail?'Email address copied.':''}</span>
      {open && (
        <section
          id="hugo-contact-panel"
          className="hugo-panel"
          role="dialog"
          aria-label="Talk to Hugo"
        >
          <button
            ref={closeButton}
            type="button"
            className="hugo-close"
            aria-label="Close Hugo contact panel"
            onClick={close}
          >
            ×
          </button>
          <div className="hugo-video">
            {hasIntroVideo && !videoFailed ? (
              <>
                <video
                  ref={video}
                  src="/video/hugo-intro.mp4"
                  poster="/videos/mtt-rigid-showcase-poster.jpg"
                  autoPlay
                  muted={muted}
                  loop
                  playsInline
                  preload="none"
                  onError={() => setVideoFailed(true)}
                  onPause={() => setPaused(true)}
                  onPlay={() => setPaused(false)}
                  aria-label="Hugo introduction"
                >
                  <track kind="captions" src="/video/hugo-intro.en.vtt" srcLang="en" label="English" default />
                </video>
                <div className="hugo-video-controls">
                  <button
                    type="button"
                    aria-label={muted ? 'Turn sound on' : 'Mute introduction video'}
                    aria-pressed={!muted}
                    onClick={() => {
                      setMuted(!muted);
                      if (video.current?.paused) {
                        void video.current.play().catch(() => setPaused(true));
                      }
                    }}
                  >
                    {muted ? 'Sound on' : 'Mute'}
                  </button>
                  <button
                    type="button"
                    aria-label={paused ? 'Play introduction video' : 'Pause introduction video'}
                    onClick={() => {
                      if (video.current) {
                        if (paused) void video.current.play().catch(() => setPaused(true));
                        else video.current.pause();
                      }
                    }}
                  >
                    {paused ? 'Play' : 'Pause'}
                  </button>
                </div>
              </>
            ) : (
              <div className="hugo-fallback">
                <MTTMonogram size={80} />
                <span>MTT Packaging</span>
              </div>
            )}
          </div>
          <div className="hugo-content">
            <h2>Hi, I’m Hugo.</h2>
            <p className="hugo-message">
              Let’s talk about your packaging.
              <span className="hugo-trust-note">
                Sample first · 24h reply target · 1,000 per design
              </span>
            </p>
            {hasIntroVideo && (
              <details className="hugo-transcript">
                <summary>Read Hugo’s introduction</summary>
                <p>Hi, I’m Hugo from MTT Packaging. If you’re working on custom packaging, send me your product photo, dimensions, or idea. I can help you review the structure, insert, and production options in China.</p>
              </details>
            )}
            <div className="hugo-actions">
              <a className="hugo-action hugo-primary" href="/request-a-quote">
                Send your brief <span aria-hidden="true">→</span>
              </a>
              <a
                className="hugo-action"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp +86 172 0711 0964 <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="hugo-action hugo-copy-row"
                onClick={copyEmail}
                aria-label={`Copy ${CONTACT_EMAIL}`}
              >
                <span>{CONTACT_EMAIL}</span>
                <span>{copiedEmail ? 'Copied ✓' : 'Copy'}</span>
              </button>
            </div>
            {emailState === 'manual' && <label className="hugo-copy-fallback">
              <span role="status">Automatic copy is unavailable. Select the email below and copy it.</span>
              <input readOnly type="text" value={CONTACT_EMAIL} onFocus={e=>e.target.select()}/>
            </label>}
            <button type="button" className="hugo-project" onClick={onProjectCheck}>
              Help me get started →
            </button>
          </div>
        </section>
      )}

      <div className="hugo-dock-row">
        {showQuickRail && (
          <div className="hugo-quick-rail">
            <a
              className="hugo-rail-chip hugo-rail-wa"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="hugo-rail-chip"
              onClick={copyEmail}
              aria-label={`Copy ${CONTACT_EMAIL}`}
            >
              {copiedEmail ? 'Copied ✓' : 'Copy Email'}
            </button>
            <a
              className="hugo-rail-chip hugo-rail-quote"
              href="/request-a-quote"
            >
              Quote →
            </a>
            <button
              type="button"
              className="hugo-rail-dismiss"
              onClick={dismissRail}
              aria-label="Minimize quick contact actions"
              title="Minimize"
            >
              ×
            </button>
          </div>
        )}

        <button
          ref={launcher}
          type="button"
          className="hugo-launcher"
          aria-label="Talk to Hugo"
          aria-expanded={open}
          aria-controls={open?'hugo-contact-panel':undefined}
          aria-haspopup="dialog"
          onClick={() => {
            if (open) close();
            else {
              setPaused(false);
              setMuted(true);
              setOpen(true);
            }
          }}
        >
          <span className="hugo-avatar">
            <MTTMonogram size={30} />
            <i aria-hidden="true" />
          </span>
          <span>Talk to Hugo</span>
        </button>
      </div>
    </aside>
  );
}
