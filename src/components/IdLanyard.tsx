import { useEffect, useState } from 'react';
import Lanyard from '@/components/reactbits/Lanyard';

interface Props {
  name: string;
  handle: string;
  photo?: string;
}

const W = 1024;
const H = 1440;
const CARD = '#f4f4f5';
const INK = '#1d1d1f';

const loadPhoto = (src?: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

/** Kartu putih dengan foto tanpa latar yang menempel di sisi bawah, dan nama akun di kanan atas. */
function drawCard({ name, handle }: Props, photo: HTMLImageElement | null) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = CARD;
  ctx.fillRect(0, 0, W, H);

  if (photo) {
    const h = (photo.height * W) / photo.width;
    ctx.drawImage(photo, 0, H - h, W, h);
  } else {
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.font = '700 420px "Geist Variable"';
    ctx.fillText(name.split(' ').map((word) => word[0]).slice(0, 2).join(''), W / 2, H / 2 + 150);
  }

  ctx.fillStyle = '#6e6e73';
  ctx.textAlign = 'right';
  ctx.font = '500 46px "Geist Variable"';
  ctx.fillText(handle, W - 60, 108);
  return canvas.toDataURL('image/png');
}

export default function IdLanyard(props: Props) {
  const { name, handle, photo } = props;
  const [card, setCard] = useState<string>();

  useEffect(() => {
    let alive = true;
    // Font harus siap dulu, kalau tidak kartu tergambar dengan font bawaan browser.
    Promise.all([loadPhoto(photo), document.fonts.load('500 46px "Geist Variable"', handle)])
      .catch(() => [null] as const)
      .then(([img]) => {
        if (alive) setCard(drawCard(props, img));
      });
    return () => {
      alive = false;
    };
  }, [name, handle, photo]);

  if (!card) return null;
  return (
    <Lanyard
      frontImage={card}
      cardColor={CARD}
      size={0.54}
      strapLength={0.45}
      className="drop-shadow-[0_18px_30px_rgb(0_0_0/0.22)] dark:drop-shadow-none"
    />
  );
}
