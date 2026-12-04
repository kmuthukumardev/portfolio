import { MouseEvent } from 'react';
import { PROFILE } from '../data/profile';

export function getResumeUrl(): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${PROFILE.resumeFilename}`;
}

export async function handleResumeDownload(
  event?: MouseEvent<HTMLAnchorElement | HTMLButtonElement>
): Promise<void> {
  if (event) {
    event.preventDefault();
  }

  const url = getResumeUrl();

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      throw new Error('Received HTML instead of PDF');
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = PROFILE.resumeFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
