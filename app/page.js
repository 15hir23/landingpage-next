'use client';

import dynamic from 'next/dynamic';
import { Suspense, useEffect } from 'react';

// Dynamically import heavy components for code splitting
const BackgroundCanvas = dynamic(() => import('@/components/BackgroundCanvas'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black" />
});

const Features = dynamic(() => import('@/components/Features'), {
  loading: () => <div className="min-h-screen bg-black" />
});

const AdvancedFeatures = dynamic(() => import('@/components/AdvancedFeatures'), {
  loading: () => <div className="min-h-screen bg-black" />
});

const CTA = dynamic(() => import('@/components/CTA'), {
  loading: () => <div className="min-h-screen bg-black" />
});

const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => null
});

// Try page iframe - load only on client
const TryPage = dynamic(() => import('@/components/TryPage'), {
  ssr: false,
  loading: () => <div className="w-full h-screen bg-black" />
});

export default function Home() {
  // Handle scroll messages from iframe (same as App.js)
  useEffect(() => {
    if (typeof window === 'undefined') return;
      const handleMessage = (event) => {
        if (event.data && event.data.type === 'scroll') {
          const { section } = event.data;
          
          if (section === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const element = document.querySelector(section);
            if (element) {
              const offset = 80;
              const elementPosition = element.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - offset;
              window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
              });
            }
          }
        }
      };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="App bg-black">
      <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
        <BackgroundCanvas />
      </Suspense>
      
      {/* Try page iframe */}
      <TryPage />
      
      <Features />
      <AdvancedFeatures />
      <CTA />
      <Footer />
    </div>
  );
}

