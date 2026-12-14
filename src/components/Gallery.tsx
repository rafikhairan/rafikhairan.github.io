import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface Shot {
  thumb: string;
  full: string;
  alt: string;
  width: number;
  height: number;
}

export default function Gallery({ shots }: { shots: Shot[] }) {
  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2">
      {shots.map((s) => (
        <li key={s.full}>
          <Dialog>
            <DialogTrigger className="block w-full cursor-zoom-in rounded-2xl" aria-label={`Perbesar: ${s.alt}`}>
              <img src={s.thumb} alt={s.alt} width={s.width} height={s.height} loading="lazy" className="w-full rounded-2xl" />
            </DialogTrigger>
            <DialogContent aria-describedby={undefined} className="p-3 pt-12 sm:max-w-[min(92vw,1100px)]">
              <DialogTitle className="sr-only">{s.alt}</DialogTitle>
              <img src={s.full} alt={s.alt} width={s.width} height={s.height} className="h-auto max-h-[80svh] w-full rounded object-contain" />
            </DialogContent>
          </Dialog>
        </li>
      ))}
    </ul>
  );
}
