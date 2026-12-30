import { getCardImageMeta, getCardThemeMeta } from '../../shared/quotes.js';
import type { CardImageId, CardThemeId, Language } from '../../shared/types.js';

interface DownloadCardOptions {
  visitorName: string;
  senderName?: string;
  categoryLabel: string;
  quoteText: string;
  customMessage?: string;
  themeId?: CardThemeId;
  imageId?: CardImageId;
  lang: Language;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadLocalImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
): void {
  const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
  const canvasRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / canvasRatio;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
}

export async function downloadGreetingCardPng(options: DownloadCardOptions): Promise<void> {
  const width = 1200;
  const height = 760;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const imageMeta = getCardImageMeta(options.imageId);
  const theme = getCardThemeMeta(options.themeId);
  const accentHex = imageMeta?.accentHex ?? theme.accentHex;
  const secondaryHex = imageMeta?.secondaryHex ?? theme.secondaryHex;

  // 1. Draw chosen image backdrop OR gradient theme
  let drewImage = false;
  if (imageMeta) {
    const loaded = await loadLocalImage(imageMeta.src);
    if (loaded) {
      drawCoverImage(ctx, loaded, width, height);
      const scrim = ctx.createRadialGradient(width * 0.5, height * 0.45, 60, width * 0.5, height * 0.5, 680);
      scrim.addColorStop(0, 'rgba(6, 9, 24, 0.58)');
      scrim.addColorStop(1, 'rgba(5, 7, 17, 0.78)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);
      drewImage = true;
    }
  }

  if (!drewImage) {
    const [c1, c2, c3] = theme.bgGradient;
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, c1);
    bgGrad.addColorStop(0.5, c2);
    bgGrad.addColorStop(1, c3);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(width * 0.5, height * 0.35, 30, width * 0.5, height * 0.45, 520);
    glow.addColorStop(0, `${accentHex}33`);
    glow.addColorStop(0.6, `${secondaryHex}14`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 60; i += 1) {
      const sx = ((i * 197) % 1140) + 30;
      const sy = ((i * 131) % 700) + 30;
      const sr = (i % 3) + 1;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? `${accentHex}70` : 'rgba(255,255,255,0.45)';
      ctx.fill();
    }
  }

  // 2. Ornamental double metallic frame
  ctx.strokeStyle = `${accentHex}aa`;
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  ctx.strokeStyle = `${accentHex}44`;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  const corners: Array<[number, number, number, number]> = [
    [42, 42, 1, 1],
    [width - 42, 42, -1, 1],
    [42, height - 42, 1, -1],
    [width - 42, height - 42, -1, -1],
  ];
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 38);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 38, cy);
    ctx.stroke();
  }

  // 3. Header Crest & Category
  ctx.textAlign = 'center';
  ctx.fillStyle = accentHex;
  ctx.font = '700 22px "Plus Jakarta Sans", "Noto Sans Arabic", sans-serif';
  ctx.fillText(`HAPPY NEW YEAR 2027  •  ${options.categoryLabel.toUpperCase()}`, width / 2, 108);

  // Recipient Line
  ctx.fillStyle = '#fff9eb';
  ctx.font =
    options.lang === 'ur'
      ? '700 34px "Noto Sans Arabic", Tahoma, sans-serif'
      : '700 36px "Cinzel", Georgia, serif';
  const greetingLine =
    options.lang === 'ur'
      ? `نیا سال 2027 مبارک ہو، ${options.visitorName}!`
      : options.lang === 'roman'
        ? `Naya Saal 2027 Mubarak Ho, ${options.visitorName}!`
        : `Happy New Year 2027, ${options.visitorName}!`;
  ctx.fillText(greetingLine, width / 2, 172);

  // Divider line
  ctx.strokeStyle = `${accentHex}66`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 140, 202);
  ctx.lineTo(width / 2 + 140, 202);
  ctx.stroke();

  // 4. Quote Body
  ctx.direction = options.lang === 'ur' ? 'rtl' : 'ltr';
  ctx.fillStyle = '#ffffff';
  ctx.font =
    options.lang === 'ur'
      ? '600 32px "Noto Sans Arabic", Tahoma, sans-serif'
      : '600 33px "Cormorant Garamond", Georgia, serif';

  const wrapped = wrapTextLines(ctx, `“${options.quoteText}”`, width - 220).slice(0, 6);
  const lineHeight = options.lang === 'ur' ? 54 : 46;
  const startY = Math.max(275, 360 - ((wrapped.length - 1) * lineHeight) / 2);
  wrapped.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineHeight);
  });

  // 5. Optional note & Sender attribution
  let footerY = startY + wrapped.length * lineHeight + 36;
  if (options.customMessage) {
    ctx.fillStyle = `${secondaryHex}ee`;
    ctx.font = '500 22px "Plus Jakarta Sans", "Noto Sans Arabic", sans-serif';
    ctx.fillText(options.customMessage.slice(0, 90), width / 2, Math.min(footerY, 595));
    footerY += 40;
  }

  ctx.direction = 'ltr';
  if (options.senderName) {
    const badgeY = Math.max(Math.min(footerY + 12, 650), 610);
    ctx.fillStyle = `${accentHex}24`;
    ctx.strokeStyle = `${accentHex}99`;
    ctx.lineWidth = 1.5;
    const boxW = 540;
    const boxH = 62;
    const boxX = width / 2 - boxW / 2;
    ctx.beginPath();
    ctx.roundRect(boxX, badgeY - 40, boxW, boxH, 31);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex;
    ctx.font = '700 22px "Plus Jakarta Sans", "Noto Sans Arabic", sans-serif';
    const attribution =
      options.lang === 'ur'
        ? `نیک تمنائیں از: ${options.senderName}  •  شیئر کردہ از: ${options.senderName}`
        : `Shared & Best Wishes by ${options.senderName}`;
    ctx.fillText(attribution, width / 2, badgeY - 2);
  }

  // Brand copyright watermark
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('© 2027 Innovexa Technologies. All Rights Reserved.', width / 2, 712);

  const link = document.createElement('a');
  const safeName = options.visitorName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || '2027';
  link.download = `happy-new-year-2027-${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
