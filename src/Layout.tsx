import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { domAnimation, LazyMotion } from 'framer-motion';
import { Navbar } from './components/Navbar/Navbar';
import { ChatButton } from './components/ChatButton';
import inter400 from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
import inter800 from '@fontsource/inter/files/inter-latin-800-normal.woff2?url';

export function Layout() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Helmet>
        <html lang="en" />
        <link rel="preload" href={inter800} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={inter400} as="font" type="font/woff2" crossOrigin="anonymous" />
      </Helmet>
      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="pb-20 md:pb-0">
        <Outlet />
      </main>
      <ChatButton />
    </LazyMotion>
  );
}
