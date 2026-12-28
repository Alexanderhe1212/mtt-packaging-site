export default function MTTPackagingMark({ size = 40, lazy = false }: { size?: number; lazy?: boolean }) {
  return <img src="/brand/responsive/mtt-gold-triangle-108.webp" width={size} height={size} decoding="async" fetchPriority="low" {...(lazy ? { loading: 'lazy' } : {})} alt="MTT Packaging" style={{ display: 'block', objectFit: 'contain', flexShrink: 0 }} />;
}
