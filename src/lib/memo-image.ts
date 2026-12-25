export interface MemoContent {
  title: string;
  sections: { label: string; text: string }[];
  foot: string;
}

const WIDTH = 1080;
const PAD = 96;

/** 在本地画布上生成备忘卡片图片，不经过服务器。 */
export function renderMemoImage(memo: MemoContent): Promise<Blob> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.reject(new Error('Canvas unavailable'));
  const root = getComputedStyle(document.documentElement);
  const serif = root.getPropertyValue('--serif');
  const sans = root.getPropertyValue('--sans');
  const bodyFont = `36px ${sans}`;

  ctx.font = bodyFont;
  const sections = memo.sections.map((section) => ({
    label: section.label,
    lines: section.text.split('\n').flatMap((line) => wrap(ctx, line, WIDTH - PAD * 2)),
  }));
  const height = PAD + 110 + sections.reduce((sum, { lines }) => sum + 60 + lines.length * 62 + 50, 0) + 60 + PAD;
  canvas.width = WIDTH;
  canvas.height = height;

  ctx.fillStyle = '#faf7f2';
  ctx.fillRect(0, 0, WIDTH, height);
  ctx.textBaseline = 'top';
  let y = PAD;
  ctx.fillStyle = '#2c2a29';
  ctx.font = `600 56px ${serif}`;
  ctx.fillText(memo.title, PAD, y);
  y += 110;
  for (const { label, lines } of sections) {
    ctx.fillStyle = '#4b6a5e';
    ctx.font = `30px ${sans}`;
    ctx.fillText(label, PAD, y);
    y += 60;
    ctx.fillStyle = '#2c2a29';
    ctx.font = bodyFont;
    for (const line of lines) {
      ctx.fillText(line, PAD, y);
      y += 62;
    }
    y += 50;
  }
  ctx.fillStyle = '#6a6561';
  ctx.font = `30px ${serif}`;
  ctx.fillText(memo.foot, PAD, y);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Image export failed'))), 'image/png'),
  );
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const char of text) {
    if (line && ctx.measureText(line + char).width > maxWidth) {
      lines.push(line);
      line = char;
    } else {
      line += char;
    }
  }
  lines.push(line);
  return lines;
}
