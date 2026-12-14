import { icons } from '@/lib/tech';

// Logo yang aslinya hampir hitam mengikuti warna teks supaya terlihat di mode gelap.
const tooDark = new Set(['Three.js', 'Next.js', 'Elasticsearch']);

/** Ikon dekoratif; nama teknologinya selalu ditulis di sebelahnya. Teknologi tanpa ikon tidak menampilkan apa-apa. */
export default function TechIcon({ name, className }: { name: string; className?: string }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" className={className} fill={tooDark.has(name) ? 'currentColor' : `#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
