import { Download } from 'lucide-react';
import StarBorder from '@/components/reactbits/StarBorder';
import { neon } from '@/lib/neon';

export default function DownloadButton({ href, filename, label }: { href: string; filename: string; label: string }) {
  return (
    <StarBorder
      as="a"
      href={href}
      download={filename}
      color={neon[2]}
      trailColor={neon[0]}
      radius={12}
      thickness={1.5}
      backgroundColor="var(--card)"
      textColor="var(--foreground)"
      borderColor="var(--border)"
      className="!inline-flex h-12 items-center justify-center gap-2.5 !px-6 !py-0 text-base font-medium"
    >
      {label}
      <Download className="size-4.5" aria-hidden="true" />
    </StarBorder>
  );
}
