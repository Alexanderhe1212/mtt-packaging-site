'use client';

import { useState } from 'react';

export default function CopyEmailButton({
  email = 'info@mttpackaging.com',
  className = 'ed-copy-email',
  label = 'Copy',
}: {
  email?: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers or restricted contexts
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      aria-label={copied ? `Copied ${email}` : `Copy email address ${email}`}
      title={`Copy ${email}`}
    >
      {copied ? 'Copied ✓' : label}
    </button>
  );
}
