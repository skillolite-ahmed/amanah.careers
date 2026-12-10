import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Purpose } from './components/Purpose';
import { About } from './components/About';
import { Approach } from './components/Approach';
import { HalalScreening } from './components/HalalScreening';
import { Values } from './components/Values';
import { Difference } from './components/Difference';
import { Audience } from './components/Audience';
import { RightFit } from './components/RightFit';
import { EarlyAccess } from './components/EarlyAccess';
import { Contact } from './components/Contact';
import { EthicalFoundation } from './components/EthicalFoundation';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  useEffect(() => {
    const motionSectionSelector = '.hero-section, #approach, #problem, #halal-screening, #values, #difference, .payment-journey';
    const motionSections = [...document.querySelectorAll(motionSectionSelector)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const synchronizeSvgMotion = (section: Element) => {
      const shouldPause = document.hidden || reducedMotion.matches || section.classList.contains('motion-paused');
      section.querySelectorAll<SVGSVGElement>('svg[data-motion-svg]').forEach((svg) => {
        if (shouldPause) {
          svg.pauseAnimations();
        } else {
          svg.unpauseAnimations();
        }
      });
    };

    const updateDocumentMotion = () => {
      document.documentElement.classList.toggle('is-document-hidden', document.hidden);
      motionSections.forEach(synchronizeSvgMotion);
    };
    updateDocumentMotion();
    document.addEventListener('visibilitychange', updateDocumentMotion);
    reducedMotion.addEventListener('change', updateDocumentMotion);

    if (!('IntersectionObserver' in window)) {
      return () => {
        document.removeEventListener('visibilitychange', updateDocumentMotion);
        reducedMotion.removeEventListener('change', updateDocumentMotion);
        document.documentElement.classList.remove('is-document-hidden');
      };
    }

    const revealTargets = document.querySelectorAll(
      [
        'main > section:not(#home) h2',
        '#problem .comparison-heading > p',
        '.comparison-card',
        '#approach > div > div:first-child > p',
        '.service-card',
        '#values > div > div:first-child > p',
        '.process-card',
        '.process-mobile > div',
        '#difference .difference-copy > p',
        '#audience > div > div:first-child > p',
        '.audience-card',
        '#right-fit .right-fit-subtitle',
        '.right-fit-card',
        '#early-access > div > div:first-child > p',
        '.collaboration-overview',
        '.participation-card',
        '.commitment-panel',
        '.payment-journey-header',
        '.payment-card',
        '.payment-trust-area',
        '.application-panel > p',
        '.application-card',
        '#contact > div > div:first-child > p',
        '.contact-card',
        '.ethics-panel > p',
        '.ethics-principles',
      ].join(', '),
    );

    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
          entry.target.classList.add('entered');
        } else if (!entry.isIntersecting) {
          entry.target.classList.remove('entered');
        }
      }
    }, { threshold: [0, 0.005, 0.02, 0.12] });

    const motionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const wasPaused = entry.target.classList.contains('motion-paused');
        const shouldPause = !entry.isIntersecting || (
          wasPaused ? entry.intersectionRatio < 0.02 : entry.intersectionRatio <= 0.005
        );
        entry.target.classList.toggle('motion-paused', shouldPause);
        synchronizeSvgMotion(entry.target);
      }
    }, { threshold: [0.005, 0.02] });

    for (const section of motionSections) {
      section.classList.add('motion-paused');
      synchronizeSvgMotion(section);
      motionObserver.observe(section);
    }
    revealTargets.forEach((element) => revealObserver.observe(element));

    return () => {
      motionObserver.disconnect();
      revealObserver.disconnect();
      document.removeEventListener('visibilitychange', updateDocumentMotion);
      reducedMotion.removeEventListener('change', updateDocumentMotion);
      document.documentElement.classList.remove('is-document-hidden');
    };
  }, []);
  return (
    <div className="obsidian-app-shell min-h-screen flex flex-col selection:bg-[#1269A8] selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main page flow */}
      <main id="main-content" className="flex-1">
        {/* Hero (preserved gradient) */}
        <Hero />

        <Purpose />

        {/* The Challenge (Midnight to Obsidian) */}
        <About />

        {/* Our Services (Deep Sapphire) */}
        <Approach />

        <HalalScreening />

        {/* The Process (Sapphire to Ocean Obsidian) */}
        <Values />

        {/* What Makes Amanah Careers Different? (Obsidian) */}
        <Difference />

        {/* Who We Help (Deep Sapphire) */}
        <Audience />

        {/* 8. Right Fit */}
        <RightFit />

        {/* Participation & Trust (Ocean Obsidian) and Final Application CTA (Midnight) */}
        <EarlyAccess />

        {/* Contact (Obsidian) */}
        <Contact />

        {/* Our Ethical Foundation (Deep Ocean Obsidian) */}
        <EthicalFoundation />
      </main>

      {/* Footer (Obsidian) */}
      <Footer />
    </div>
  );
};

export default App;
