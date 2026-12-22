import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Purpose } from './components/Purpose';
import { ActionKit } from './components/ActionKit';
import { Approach } from './components/Approach';
import { Values } from './components/Values';
import { Payment, EarlyAccess } from './components/EarlyAccess';
import { JobsPage } from './jobs/JobPages';
import { HomeJobSearch } from './jobs/HomeJobSearch';
import { Footer } from './components/Footer';

export default function App() {
  const route = window.location.pathname.replace(/\/+$|^\/+/, '');
  const isJobs = route === 'jobs' || route.startsWith('jobs/');
  const jobId = route.startsWith('jobs/') ? route.slice(5) : undefined;
  // Resolve the services anchor after React mounts the homepage.
  useEffect(() => {
    if (isJobs || window.location.hash !== '#approach') return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('approach')?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isJobs]);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" data-amanah-release="v5-home-job-search">
        {isJobs ? <JobsPage id={jobId} /> : <>
        <Hero />
        <HomeJobSearch />
        <Purpose />
        <Approach />
        <ActionKit />
        <Values />
        <Payment />
        <EarlyAccess />
        </>}
      </main>
      <Footer />
    </>
  );
}
export { App };
