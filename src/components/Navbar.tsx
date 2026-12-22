import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { ApplyLink } from './Shared';
export function Navbar() {
  const onJobs = window.location.pathname === '/jobs' || window.location.pathname.startsWith('/jobs/');
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuButton.current?.focus(); } };
    const closeOutside = (e: PointerEvent) => { if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(false); };
    const desktop = window.matchMedia('(min-width: 1200px)');
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    desktop.addEventListener('change', resize);
    return () => { document.removeEventListener('keydown', closeOnEscape); document.removeEventListener('pointerdown', closeOutside); desktop.removeEventListener('change', resize); };
  }, [open]);
  return <header className="site-header" ref={header}>
    <div className="container nav-row">
      <a className="nav-brand" href="/#home" onClick={()=>setOpen(false)} aria-label="Amanah Careers — return to top"><img src="/amanah-careers-logo-transparent.png" alt="Amanah Careers"/></a>
      <nav className="desktop-navigation" aria-label="Main navigation">{siteConfig.navItems.map(item=><a key={item.href} href={item.href} className={item.href === '/jobs' && onJobs ? 'jobs-nav-active' : undefined} aria-current={item.href === '/jobs' && onJobs ? 'page' : undefined}>{item.label}</a>)}</nav>
      <div className="desktop-cta"><ApplyLink compact/></div>
      <button type="button" className="menu-toggle" ref={menuButton} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X size={26}/>:<Menu size={26}/>}</button>
    </div>
    <nav id="mobile-navigation" className="mobile-drawer" aria-label="Mobile navigation" hidden={!open}>{siteConfig.navItems.map(item=><a key={item.href} href={item.href} className={item.href === '/jobs' && onJobs ? 'jobs-nav-active' : undefined} aria-current={item.href === '/jobs' && onJobs ? 'page' : undefined} onClick={()=>setOpen(false)}>{item.label}</a>)}<div onClick={()=>setOpen(false)}><ApplyLink/></div></nav>
  </header>;
}
