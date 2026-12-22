import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const companyHeaders = ['id','name','website','careers_url','application_hosts','industry','logo_path','verified_on','verified_by','verification_notes'];
export const vacancyHeaders = ['id','company_id','title','location','experience_min','experience_max','category','skills','summary','responsibilities','source_url','application_url','source_kind','reference_id','status','verified_on','verified_by','verification_notes','application_checked_on','closing_date','direct_application_confirmed','review_notes'];

export function parseCSV(str, headers) {
  // Supports quoted cells, commas, line breaks, doubled quotes, CRLF and UTF-8 BOM.
  str = str.replace(/^\uFEFF/, '');
  const rows = []; let row = [], field = '', quoted = false, afterQuote = false;
  const pushCell = () => { row.push(field); field = ''; afterQuote = false; };
  const pushRow = () => { pushCell(); if(row.some(v=>v.trim())) rows.push(row); row=[]; };
  for (let i=0;i<str.length;i++) {
    const c=str[i];
    if(quoted) { if(c==='"'){if(str[i+1]==='"'){field+='"';i++;}else{quoted=false;afterQuote=true;}}else field+=c;continue; }
    if(c==='\r'||c==='\n'){if(c==='\r'&&str[i+1]==='\n')i++;pushRow();}
    else if(c===',')pushCell();
    else if(c==='"'&&!field&&!afterQuote)quoted=true;
    else if(afterQuote) { if(c!==' '&&c!=='\t')throw Error('Unexpected character after quoted CSV cell'); }
    else if(c==='"')throw Error('Unexpected quote in CSV cell — save as CSV UTF-8.');
    else field+=c;
  }
  if(quoted)throw Error('Unclosed quoted CSV cell');
  if(field||row.length||afterQuote)pushRow();
  const head=rows.shift()?.map(x=>x.trim());
  if(!head||head.length!==headers.length||headers.some(x=>!head.includes(x))||new Set(head).size!==head.length)
    throw Error('CSV columns were changed. Restore the original header row.');
  return rows.map((values,i)=>{
    if(values.length!==head.length)throw Error('CSV row '+(i+2)+' has '+values.length+' cells; expected '+head.length);
    return Object.fromEntries(head.map((v,j)=>[v,values[j].trim()]));
  });
}
export const indiaToday = (now=new Date()) => new Date(now.getTime()+330*60*1000).toISOString().slice(0,10);
const dateOK = d => /^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const addDays=(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10);
const goodID = id => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
const webURL = value => {try {const u=new URL(value); return u.protocol==='https:'&&!u.username&&!u.password?u:null;}catch{return null;}};
const split = value=>value.split('|').map(v=>v.trim()).filter(Boolean);
const nonempty = v=>typeof v==='string'&&v.trim().length>0;
export function buildPublishedJobs(companies, vacancies, today=indiaToday()) {
  if(!dateOK(today))throw Error('Invalid current date');
  const companiesById=new Map(), ids=new Set(), published=[], errors=[];
  for(const c of companies){
    if(!goodID(c.id)||companiesById.has(c.id))throw Error('Invalid or duplicate company ID: '+c.id);
    if(!nonempty(c.name)||!webURL(c.website)||!webURL(c.careers_url)||!split(c.application_hosts).length||split(c.application_hosts).some(h=>!/^([a-z0-9-]+\.)+[a-z0-9-]+$/i.test(h)))throw Error('Company '+c.id+' needs valid name, HTTPS links and allowed application hosts');
    if(c.logo_path&&!/^\/company-logos\/[a-zA-Z0-9_-]+\.(png|webp|jpg|jpeg)$/i.test(c.logo_path))throw Error('Invalid logo path for '+c.id);
    companiesById.set(c.id,c);
  }
  for(const v of vacancies){
    if(!goodID(v.id)||ids.has(v.id))throw Error('Invalid or duplicate job ID: '+v.id);ids.add(v.id);
    if(!['shortlisted','pending','verified','rejected','closed'].includes(v.status))throw Error(v.id+': invalid status');
    if(v.status!=='verified')continue;
    try {
      const require=(condition,message)=>{if(!condition)throw Error(message);};
      const c=companiesById.get(v.company_id);
      require(c,'company ID not found');
      require(dateOK(c.verified_on)&&c.verified_on<=today&&nonempty(c.verified_by)&&nonempty(c.verification_notes),'company verification is incomplete');
      require(nonempty(v.title)&&nonempty(v.location)&&nonempty(v.category)&&nonempty(v.summary)&&split(v.skills).length&&split(v.responsibilities).length,'job description, responsibilities or skills missing');
      require(/^\d+$/.test(v.experience_min)&&Number(v.experience_min)>=0&&(!v.experience_max||(/^\d+$/.test(v.experience_max)&&Number(v.experience_max)>=Number(v.experience_min))),'invalid experience range');
      require(dateOK(v.verified_on)&&v.verified_on<=today&&nonempty(v.verified_by)&&nonempty(v.verification_notes),'role verification is incomplete');
      require(dateOK(v.application_checked_on)&&v.application_checked_on<=today,'application check date missing or invalid');
      require(!v.closing_date||dateOK(v.closing_date),'invalid closing date');
      require(webURL(v.source_url),'source URL missing');
      const app=webURL(v.application_url);
      require(app,'application URL is missing or invalid');
      const officialHost=split(c.application_hosts).some(h=>app.hostname===h||app.hostname.endsWith('.'+h));
      let applicationKind;
      if(v.source_kind==='company_linkedin'){
        require((app.hostname==='linkedin.com'||app.hostname.endsWith('.linkedin.com'))&&app.pathname.includes('/jobs/view/')&&v.application_url===v.source_url,'original company LinkedIn vacancy link required');
        require(v.direct_application_confirmed==='yes','a human must confirm the company-posted vacancy link');
        applicationKind='company_linkedin';
      } else if(v.source_kind==='official_listing'){
        require(officialHost&&v.application_url===v.source_url,'official employer listing URL required');
        require(v.direct_application_confirmed==='no','listing fallback must not be described as a direct vacancy link');
        applicationKind='official_listing';
      } else {
        require(v.source_kind==='official_detail','unknown application source type');
        require(officialHost,'application URL is not on an allowed official career host');
        require(app.pathname!=='/'||app.search.length>0,'application URL must be role-specific, not an employer homepage');
        require(v.direct_application_confirmed==='yes','a human must confirm the direct vacancy/application link');
        applicationKind='official_detail';
      }
      const expiresOn=[addDays(v.application_checked_on,14),v.closing_date||'9999-12-31'].sort()[0];
      if(expiresOn<today)continue;
      published.push({id:v.id,title:v.title,company:{id:c.id,name:c.name,website:c.website,industry:c.industry,logo:c.logo_path},location:v.location,experienceMin:Number(v.experience_min),experienceMax:v.experience_max===''?null:Number(v.experience_max),category:v.category,skills:split(v.skills),summary:v.summary,responsibilities:split(v.responsibilities),applicationUrl:v.application_url,applicationKind,referenceId:v.reference_id,verifiedOn:v.verified_on,applicationCheckedOn:v.application_checked_on,expiresOn});
    } catch(e){errors.push(v.id+': '+e.message);}
  }
  if(errors.length)throw Error('Publication blocked; fix these verified rows:\n'+errors.join('\n'));
  return published.sort((a,b)=>b.verifiedOn.localeCompare(a.verifiedOn)||a.title.localeCompare(b.title));
}
export function publishFromFiles(root){
  const companies=parseCSV(readFileSync(resolve(root,'data/companies.csv'),'utf8'),companyHeaders);
  const vacancies=parseCSV(readFileSync(resolve(root,'data/vacancies.csv'),'utf8'),vacancyHeaders);
  const jobs=buildPublishedJobs(companies,vacancies);
  writeFileSync(resolve(root,'src/jobs/publishedJobs.json'),JSON.stringify(jobs,null,2)+'\n');
  console.log('Published '+jobs.length+' active, reviewed vacancy record(s). Only the public projection is bundled.');
  return jobs;
}
