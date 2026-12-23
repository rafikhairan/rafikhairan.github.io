// Navbar di HP. Menunya meniru React Bits "Staggered Menu", tetapi dengan <dialog> dan transisi CSS (.staggered di global.css), tanpa GSAP.
import { useRef, type ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';
import SocialIcon from '@/components/SocialIcon';
import { useDark } from '@/lib/useDark';
import { site } from '@/site';

interface Props {
  items: { label: string; href: string }[];
  active: string;
  /** Nama bagian yang sedang dibaca. */
  title: string;
  label: string;
  themeLabel: string;
  menuLabel: { open: string; close: string };
  language: { label: string; href: string; ariaLabel: string };
  onToggleTheme: () => void;
}

const ROUND =
  'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border bg-card/80 text-foreground backdrop-blur-md transition-colors active:bg-accent';

export default function MobileNav({ items, active, title, label, themeLabel, menuLabel, language, onToggleTheme }: Props) {
  const dark = useDark();
  const dialog = useRef<HTMLDialogElement>(null);

  // Dipakai di halaman dan di dalam menu pada posisi yang sama, jadi tombolnya terlihat diam saat menu terbuka.
  const bar = (middle: ReactNode, menuButton: ReactNode) => (
    <div className="flex items-center gap-2">
      <button type="button" className={ROUND} aria-label={themeLabel} onClick={onToggleTheme}>
        {dark ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
      </button>
      {middle}
      {menuButton}
      <a href={language.href} aria-label={language.ariaLabel} className={`${ROUND} text-[13px] font-semibold`}>
        {language.label}
      </a>
    </div>
  );
  const lines = (
    <span className="menu-lines" aria-hidden="true">
      <span />
      <span />
    </span>
  );

  return (
    <nav aria-label={label} className="pointer-events-auto w-full sm:hidden">
      {bar(
        <p className="min-w-0 flex-1 overflow-hidden pl-1.5 font-semibold tracking-tight" aria-hidden="true">
          {/* key: teks baru dipasang ulang supaya animasinya jalan setiap ganti bagian */}
          <span key={title} className="section-name block truncate">
            {title}
          </span>
        </p>,
        <button type="button" className={ROUND} aria-label={menuLabel.open} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          {lines}
        </button>,
      )}
      <dialog ref={dialog} className="staggered" aria-label={label}>
        <div className="staggered-layer bg-[#1c82ad]" />
        <div className="staggered-layer bg-[#03c988]" />
        <div className="staggered-layer staggered-panel">
          <ul className="my-auto space-y-3">
            {items.map((item) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  aria-current={item.href === active ? 'true' : undefined}
                  onClick={() => dialog.current?.close()}
                  className="staggered-item block py-1 text-[clamp(2.5rem,13vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.04em] aria-[current]:text-(--brand-to)"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="staggered-links flex flex-wrap gap-x-6">
            {site.links.map((link) => (
              <li key={link.label}>
                <a href={link.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2.5 font-medium">
                  <SocialIcon name={link.label} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute inset-x-5 top-4">
          {bar(
            <span className="flex-1" />,
            <button type="button" autoFocus className={ROUND} aria-label={menuLabel.close} onClick={() => dialog.current?.close()}>
              {lines}
            </button>,
          )}
        </div>
      </dialog>
    </nav>
  );
}
