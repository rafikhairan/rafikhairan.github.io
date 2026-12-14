import type { CSSProperties, ReactNode } from 'react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { useDark } from '@/lib/useDark';

const surface = {
  '--spotlight-card-surface': 'var(--card)',
  '--spotlight-card-border': 'var(--border)',
  '--spotlight-card-shadow': 'none',
} as CSSProperties;

/** SpotlightCard dengan warna web ini, terang dan gelap. */
export default function NeonCard({ color, className, children }: { color: string; className?: string; children: ReactNode }) {
  const dark = useDark();
  return (
    <SpotlightCard
      theme={dark ? 'dark' : 'light'}
      spotlightColor={color}
      intensity={dark ? 0.3 : 0.6}
      borderGlow={1}
      spotlightSize={360}
      className={className}
      style={surface}
    >
      {children}
    </SpotlightCard>
  );
}
