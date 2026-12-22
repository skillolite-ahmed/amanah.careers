import { ArrowRight, Briefcase, MapPin, Search, ShieldCheck } from 'lucide-react';
import { currentJobs } from './jobs';
import './jobs.css';

export function HomeJobSearch() {
  const locations = Array.from(new Set(currentJobs().flatMap(job => job.location.split(/\s*\/\s*/)))).sort();
  return (
    <section id="find-jobs" className="home-jobs-section" aria-labelledby="home-jobs-title">
      <div className="container">
        <div className="home-jobs-panel">
          <div className="home-jobs-heading">
            <div>
              <h2 id="home-jobs-title">Search <span>Verified Halal Jobs</span></h2>
              <p>Find career opportunities by job title, skill or location.</p>
            </div>
            <ShieldCheck className="home-jobs-heading-icon" size={34} strokeWidth={1.6} aria-hidden="true"/>
          </div>
          <form className="home-jobs-form" action="/jobs" method="get" role="search" aria-label="Search verified halal jobs">
            <label className="home-jobs-field"><span>What job are you looking for?</span><div className="home-jobs-input"><Briefcase size={20} aria-hidden="true"/><input name="q" type="search" placeholder="Job title, skill or company" autoComplete="off"/></div></label>
            <label className="home-jobs-field"><span>Location</span><div className="home-jobs-input"><MapPin size={20} aria-hidden="true"/><input name="location" type="search" placeholder="City or location" list="home-job-locations" autoComplete="off"/></div></label>
            <datalist id="home-job-locations">{locations.map(location => <option key={location} value={location}/>)}</datalist>
            <button className="button button-primary home-jobs-submit" type="submit"><Search size={19} aria-hidden="true"/>Search Jobs</button>
          </form>
          <div className="home-jobs-bottom">
            <a className="home-jobs-browse" href="/jobs"><ShieldCheck size={19} aria-hidden="true"/>View All Verified Halal Jobs <ArrowRight size={19} aria-hidden="true"/></a>
          </div>
        </div>
      </div>
    </section>
  );
}
