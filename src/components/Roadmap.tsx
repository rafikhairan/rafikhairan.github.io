// Jalan berkelok yang terisi gradasi mengikuti scroll, idenya dari Aceternity "Tracing Beam".
import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import NeonCard from '@/components/NeonCard';
import { neon } from '@/lib/neon';

interface Job {
  role: string;
  company: string;
  period: string;
  html: string; // hasil render Markdown milik sendiri saat build
}

interface Road {
  d: string;
  width: number;
  height: number;
  scale: number; // di HP jalannya setengah tebal supaya kartunya lebih lebar
  stops: { x: number; y: number }[];
}

/** Lebih dari 4 poin: tampil 3 dulu, supaya tinggi kartu mirip dan sisi seberangnya tidak kosong panjang. */
function Points({ html, more, less }: { html: string; more: string; less: string }) {
  const points = html.match(/<li>[\s\S]*?<\/li>/g) ?? [];
  const shown = points.length > 4 ? 3 : points.length;
  const list = (items: string[]) => (
    <div className="prose-md !text-base text-muted-foreground max-md:!leading-normal max-md:[&_li+li]:mt-2 max-md:[&_ul]:!pl-4.5" dangerouslySetInnerHTML={{ __html: `<ul>${items.join('')}</ul>` }} />
  );
  return (
    <div className="mt-4">
      {list(points.slice(0, shown))}
      {shown < points.length && (
        <details className="group mt-3">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded font-medium underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{more.replace('{n}', String(points.length - shown))}</span>
            <span className="hidden group-open:inline">{less}</span>
            <ChevronDown className="size-4.5 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="mt-3">{list(points.slice(shown))}</div>
        </details>
      )}
    </div>
  );
}

export default function Roadmap({ jobs, more, less }: { jobs: Job[]; more: string; less: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const [road, setRoad] = useState<Road>();
  const { scrollYProgress } = useScroll({ target: boxRef, offset: ['start 65%', 'end 65%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const { width, height, top } = box.getBoundingClientRect();
      const wide = matchMedia('(min-width: 48rem)').matches; // sama dengan md: di Tailwind
      const center = wide ? width / 2 : 11;
      const sway = wide ? 46 : 3;
      const stops = [...box.querySelectorAll(':scope > ol > li')].map((li, i) => {
        const r = li.getBoundingClientRect();
        return { x: center + (i % 2 ? sway : -sway), y: r.top - top + (wide ? r.height / 2 : 36) };
      });
      const points = [{ x: center, y: 0 }, ...stops, { x: center, y: height }];
      const d = points.reduce((path, p, i) => {
        if (!i) return `M ${p.x} ${p.y}`;
        const prev = points[i - 1];
        const mid = (prev.y + p.y) / 2;
        return `${path} C ${prev.x} ${mid}, ${p.x} ${mid}, ${p.x} ${p.y}`;
      }, '');
      setRoad({ d, width, height, stops, scale: wide ? 1 : 0.5 });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const moveMarker = (value: number) => {
    const path = pathRef.current;
    if (!path || !markerRef.current) return;
    const total = path.getTotalLength();
    const done = total * Math.min(1, Math.max(0, value));
    // Jeda dua kali panjang jalan, supaya tidak ada titik yang muncul di ujungnya.
    fillRef.current?.setAttribute('stroke-dasharray', `${done} ${total * 2}`);
    const p = path.getPointAtLength(done);
    markerRef.current.setAttribute('transform', `translate(${p.x} ${p.y})`);
  };
  useMotionValueEvent(progress, 'change', moveMarker);
  useEffect(() => moveMarker(progress.get()), [road]);

  return (
    <div ref={boxRef} className="relative pb-8">
      {road && (
        <svg className="pointer-events-none absolute inset-0 overflow-visible" width={road.width} height={road.height} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="road" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={road.height}>
              {neon.map((c, i) => (
                <stop key={c} offset={i / (neon.length - 1)} stopColor={c} />
              ))}
            </linearGradient>
          </defs>
          <path d={road.d} className="stroke-border" strokeWidth={27 * road.scale + 3} strokeLinecap="round" />
          <path ref={pathRef} d={road.d} className="stroke-card" strokeWidth={27 * road.scale} strokeLinecap="round" />
          <path ref={fillRef} d={road.d} stroke="url(#road)" strokeWidth={27 * road.scale} strokeLinecap="round" strokeDasharray="0 9999" />
          <path d={road.d} className="stroke-foreground/45" strokeWidth={2 * road.scale} strokeDasharray={road.scale < 1 ? '7 8' : '12 14'} />
          {road.stops.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={8 * road.scale + 1} className="fill-background stroke-foreground" strokeWidth={3 * road.scale + 1} />
          ))}
          <g ref={markerRef}>
            <circle r={22 * road.scale} fill={neon[2]} opacity={0.3} />
            <circle r={12 * road.scale} fill={neon[2]} />
            <circle r={5 * road.scale} fill="#fff" />
          </g>
        </svg>
      )}
      <ol className="relative space-y-6 md:space-y-0">
        {jobs.map((job, i) => (
          <li key={job.company} className={`pl-9 md:w-[calc(50%-5.5rem)] md:pl-0 ${i % 2 ? 'md:ml-auto' : ''} ${i ? 'md:-mt-36' : ''}`}>
            <div className="reveal">
              <NeonCard color={neon[i % neon.length]} className="!rounded-2xl !p-5 md:!p-6">
                <p className="inline-block rounded-full border px-3 py-1 text-sm font-medium">{job.period}</p>
                <h3 className="mt-4 text-xl md:text-2xl">{job.company}</h3>
                <p className="mt-1.5 font-medium md:text-lg">{job.role}</p>
                <Points html={job.html} more={more} less={less} />
              </NeonCard>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
