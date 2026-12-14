import LightRays from '@/components/reactbits/LightRays';
import { neon } from '@/lib/neon';
import { useDark } from '@/lib/useDark';

export default function HeroRays() {
  const dark = useDark();
  return (
    <LightRays
      raysOrigin="top-left"
      raysColor={dark ? neon[2] : neon[1]}
      lightMode={!dark}
      raysSpeed={0.7}
      lightSpread={0.7}
      rayLength={2.2}
      opacity={dark ? 0.8 : 0.55}
      maxDevicePixelRatio={1}
    />
  );
}
