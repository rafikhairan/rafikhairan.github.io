import TechIcon from '@/components/TechIcon';
import { neon } from '@/lib/neon';

/** Pengganti screenshot untuk project internal yang tampilannya tidak bisa dipublikasikan. */
export default function TechCover({ tech, className }: { tech: string[]; className?: string }) {
  return (
    <div
      className={`flex w-full flex-wrap content-center items-center justify-center gap-2.5 p-4 text-white ${className ?? ''}`}
      style={{
        background: `radial-gradient(65% 95% at 10% 0%, ${neon[0]}b3, transparent), radial-gradient(65% 95% at 95% 100%, ${neon[2]}80, transparent), #0a0a0a`,
      }}
      aria-hidden="true"
    >
      {tech.map((name) => (
        <span key={name} className="grid size-11 place-items-center rounded-xl border border-white/15 bg-black/50 backdrop-blur-sm">
          <TechIcon name={name} className="size-6" />
        </span>
      ))}
    </div>
  );
}
