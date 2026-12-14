import type { ReactNode } from 'react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

interface Props {
  full: string;
  alt: string;
  zoomIn: string;
  zoomOut: string;
  children?: ReactNode;
}

/** Klik gambar untuk memperbesar, klik lagi untuk kembali. Warna latarnya diatur di global.css. */
export default function ZoomImage({ full, alt, zoomIn, zoomOut, children }: Props) {
  return (
    <Zoom zoomImg={{ src: full, alt }} zoomMargin={16} a11yNameButtonZoom={zoomIn} a11yNameButtonUnzoom={zoomOut}>
      {children}
    </Zoom>
  );
}
