import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';

export function ApplyLink({ compact = false }: { compact?: boolean }) {
  return <a className={`button button-primary${compact ? ' button-compact' : ''}`} href={siteConfig.forms.client} target="_blank" rel="noopener noreferrer">Apply for Career Support <ArrowUpRight size={18} aria-hidden="true" /></a>;
}
