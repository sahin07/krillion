import localFont from 'next/font/local';

/** Self-hosted fonts — avoids next/font Google fetch failures in Docker builds. */

export const displayFont = localFont({
  src: '../app/fonts/outfit-latin-wght-normal.woff2',
  weight: '500 700',
  display: 'swap',
  variable: '--font-display',
});

export const bodyFont = localFont({
  src: '../app/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-body',
});

export const monoFont = localFont({
  src: '../app/fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '400 500',
  display: 'swap',
  variable: '--font-mono',
});

export const pixelFont = localFont({
  src: '../app/fonts/press-start-2p-latin-400-normal.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-pixel',
});

/** Minecraft Krillion — thick blocky logo / CTA type */
export const minecraftDisplayFont = localFont({
  src: '../app/fonts/lilita-one-latin-400-normal.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-minecraft-display',
});

/** Minecraft Krillion — rounded UI body */
export const minecraftUiFont = localFont({
  src: '../app/fonts/nunito-latin-wght-normal.woff2',
  weight: '500 800',
  display: 'swap',
  variable: '--font-minecraft-ui',
});
