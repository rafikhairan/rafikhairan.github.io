import { useMemo } from 'react';
import MagicBento from '@/components/reactbits/MagicBento';
import TechIcon from '@/components/TechIcon';
import { neon } from '@/lib/neon';
import { stack } from '@/lib/tech';
import { useDark } from '@/lib/useDark';

// Lebar kartu urut sesuai `stack`: [layar besar, dari 12 kolom] dan [HP/tablet, dari 2 kolom].
const widths = [
  [5, 2],
  [4, 1],
  [3, 1],
  [3, 1],
  [6, 2],
  [3, 1],
];

const buildItems = (names: Record<string, string>) => stack.map(({ group, items: techs }, i) => ({
  id: group,
  colSpan: widths[i][0],
  compactSpan: widths[i][1],
  content: (
    <>
      <h3 className="text-base text-muted-foreground">{names[group] ?? group}</h3>
      <ul className="flex flex-wrap gap-2">
        {techs.map((name) => (
          <li
            key={name}
            className="flex h-9 items-center gap-2 rounded-full border bg-background px-2.5 text-sm font-medium whitespace-nowrap sm:px-3"
          >
            <TechIcon name={name} className="size-4.5" />
            {name}
          </li>
        ))}
      </ul>
    </>
  ),
}));

/** `names`: nama kelompok dalam bahasa lain; yang tidak disebut tampil apa adanya. */
export default function TechStack({ names }: { names: Record<string, string> }) {
  const dark = useDark();
  const items = useMemo(() => buildItems(names), [names]);
  return (
    <MagicBento
      items={items}
      columns={12}
      gap={14}
      theme={dark ? 'dark' : 'light'}
      glowColor={neon[2]}
      intro={false} // kemunculannya ikut urutan hero di index.astro
      style={{
        gridAutoRows: 'auto',
        // Abu-abu netral; bawaannya agak ungu.
        ...(dark && { ['--mb-surface' as string]: 'linear-gradient(180deg, #181818 0%, #101010 100%)' }),
      }}
    />
  );
}
