import jobs from './publishedJobs.json';

export interface Job {
  id: string;
  title: string;
  company: {id:string;name:string;website:string;industry:string;logo:string};
  location: string;
  experienceMin: number;
  experienceMax: number|null;
  category: string;
  skills: string[];
  summary: string;
  responsibilities: string[];
  applicationUrl: string;
  applicationKind: 'official_detail'|'official_listing'|'company_linkedin';
  referenceId: string;
  verifiedOn: string;
  applicationCheckedOn: string;
  expiresOn: string;
}

export const indiaToday = () => new Date(Date.now()+330*60*1000).toISOString().slice(0,10);
export const currentJobs = (): Job[] => (jobs as Job[]).filter(j=>j.expiresOn>=indiaToday());
export const experienceLabel = (job:Job) => job.experienceMax===null ? job.experienceMin+'+ years' : job.experienceMin===job.experienceMax ? job.experienceMin+' years' : job.experienceMin+'–'+job.experienceMax+' years';
export const formatDate = (date:string) => new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
