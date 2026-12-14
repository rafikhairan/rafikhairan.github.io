import type { ReactNode } from 'react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

/** Klik gambar untuk memperbesar, klik lagi untuk kembali. Warna latarnya diatur di global.css. */
export default function ZoomImage({ full, alt, children }: { full: string; alt: string; children?: ReactNode }) {
  return (
    <Zoom zoomImg={{ src: full, alt }} zoomMargin={16} a11yNameButtonZoom="Perbesar gambar" a11yNameButtonUnzoom="Kecilkan gambar">
      {children}
    </Zoom>
  );
}
