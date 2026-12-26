import MTTPackagingMark from './MTTPackagingMark';

export default function MTTMonogram({ size = 40, lazy = false }: { size?: number; lazy?: boolean }) {
  return <MTTPackagingMark size={size} lazy={lazy} />;
}
