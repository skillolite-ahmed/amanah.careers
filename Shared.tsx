import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';

export function ApplyLink({ compact = false }: { compact?: boolean }) {
  return <a className={`button button-primary${compact ? ' button-compact' : ''}`} href={siteConfig.forms.client} target="_blank" rel="noopener noreferrer">Apply for Career Support <ArrowUpRight size={18} aria-hidden="true" /></a>;
}

// Inline brand mark avoids relying on brand icons removed from some Lucide releases.
export function LinkedInMark() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 18.5H5V9h3v9.5ZM6.5 7.6a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 18.5h-3v-5c0-1.2-.4-2-1.5-2-1.2 0-1.8.8-1.8 2v5h-3V9h2.9v1.3A3.3 3.3 0 0 1 15.5 8.7c2.3 0 3.5 1.4 3.5 4.1v5.7Z"/></svg>;
}
