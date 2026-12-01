import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

const nuvetra = localFont({
  src: [
    { path: './fonts/nuvetra/Nuvetra-Thin.ttf', weight: '100', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-ThinSlanted.ttf', weight: '100', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-ExtraLight.ttf', weight: '200', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-ExtraLightSlanted.ttf', weight: '200', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-Light.ttf', weight: '300', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-LightSlanted.ttf', weight: '300', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-Slanted.ttf', weight: '400', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-Medium.ttf', weight: '500', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-MediumSlanted.ttf', weight: '500', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-SemiBoldSlanted.ttf', weight: '600', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-Bold.ttf', weight: '700', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-BoldSlanted.ttf', weight: '700', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-ExtraBold.ttf', weight: '800', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-ExtraBoldSlanted.ttf', weight: '800', style: 'italic' },
    { path: './fonts/nuvetra/Nuvetra-Black.ttf', weight: '900', style: 'normal' },
    { path: './fonts/nuvetra/Nuvetra-BlackSlanted.ttf', weight: '900', style: 'italic' },
  ],
  variable: '--font-nuvetra',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DopexCreation | Aamir Saifi — Professional Video Editor',
  description:
    'Explore cinematic edits, event films, short-form reels, and creative video projects by Aamir Saifi at DopexCreation.',
  icons: {
    icon: '/favicon.ico',
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('dopex-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${nuvetra.variable} dark scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${nuvetra.className} min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased overflow-x-hidden transition-colors duration-300`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
