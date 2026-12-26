export const DISCOVERY_SOURCE_OPTIONS = [
  'ChatGPT / Perplexity / AI Search',
  'Google / Bing Search',
  'Packaging Directory',
  'YouTube / LinkedIn',
  'Referral',
] as const;

export function trackEvent(name: string, parameters: Record<string, string> = {}) {
  try {
    if (localStorage.getItem('mtt_cookie_consent_v2') !== 'granted') return;
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', name, { transport_type: 'beacon', page_path: location.pathname, ...parameters });
  } catch { /* Analytics must never block an enquiry. */ }
}
