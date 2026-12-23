import { useEffect, useState, type ComponentProps, type CSSProperties } from 'react';
import { Moon, Sun } from 'lucide-react';
import MobileNav from '@/components/MobileNav';
import PillNav from '@/components/reactbits/PillNav';
import { useDark } from '@/lib/useDark';

const THEME = '#tema';

const toggleTheme = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Penyimpanan diblokir: tema tetap berganti, hanya tidak diingat.
  }
};

// Tempat logo di Pill Nav dipakai untuk tombol mode gelap/terang; sisanya link biasa.
function NavLink({ href, ...props }: ComponentProps<'a'>) {
  if (href !== THEME) return <a href={href} {...props} />;
  return <button type="button" onClick={toggleTheme} {...(props as ComponentProps<'button'>)} />;
}

interface Props {
  items: { label: string; href: string; ariaLabel?: string }[];
  /** Menu yang aktif di halaman selain halaman utama. */
  current?: string;
  /** Nama untuk puncak halaman utama, tampil di navbar HP. Kosong di halaman lain. */
  home?: string;
  label: string;
  themeLabel: string;
  menuLabel: { open: string; close: string };
  /** Tombol ganti bahasa di ujung kanan. */
  language: { label: string; href: string; ariaLabel: string };
}

export default function Navbar({ items, current = '', home = '', label, themeLabel, menuLabel, language }: Props) {
  const dark = useDark();
  const [active, setActive] = useState(current);

  // Tandai bagian yang sedang dibaca: bagian terakhir yang sudah naik ke sepertiga atas layar.
  useEffect(() => {
    const update = () => {
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = items.filter(({ href }) => {
        const section = document.getElementById(href.split('#')[1]);
        return section && (atBottom || section.getBoundingClientRect().top < innerHeight * 0.3);
      });
      setActive(passed.at(-1)?.href ?? current);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [items, current]);

  return (
    <>
      <MobileNav
        items={items}
        active={active}
        title={items.find((item) => item.href === active)?.label ?? home}
        label={label}
        themeLabel={themeLabel}
        menuLabel={menuLabel}
        language={language}
        onToggleTheme={toggleTheme}
      />
      {/* Pill Nav mengukur lebar elemen induknya; <astro-island> tidak punya lebar, jadi perlu div ini. */}
      <div className="flex w-full justify-center max-sm:hidden">
        <PillNav
          logo={dark ? <Sun /> : <Moon />}
          logoAlt={themeLabel}
          logoHref={THEME}
          linkComponent={NavLink}
          items={items}
          end={language}
          activeHref={active}
          theme={dark ? 'dark' : 'light'}
          highlightColor={dark ? '#ededed' : '#1d1d1f'}
          ariaLabel={label}
          collapse="never"
          className="pointer-events-auto"
          style={
            {
              '--pn-x': '18px',
              '--pn-font': '15px',
              '--pn-mark': '18px',
              // Abu-abu netral; bawaannya agak ungu.
              ...(dark && {
                '--pn-surface': 'rgb(20 20 20 / 0.7)',
                '--pn-tile': 'linear-gradient(180deg, #2a2a2a, #1b1b1b)',
              }),
            } as CSSProperties
          }
        />
      </div>
    </>
  );
}
