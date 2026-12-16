import { ApplyLink } from './Shared';
const steps = [
  { title: 'Tell Us About Yourself', description: 'Share your experience, career goals and employment preferences.' },
  { title: 'Let’s Connect', description: 'We discuss your requirements and agree on the scope of support and service terms.' },
  { title: 'Move Forward Together', description: 'Receive personalised career support while remaining in control of your career decisions.' },
];
export function Values() {
  return <section id="values" className="section process-section">
    <div className="container">
      <header className="section-heading centered"><span className="eyebrow">How it works</span><h2>Your Next Career Move Starts Here.</h2></header>
      <ol className="steps-grid">{steps.map(({title,description},i)=><li key={title} className="step-card"><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
      <p className="process-note centered">We do the groundwork. You remain in control. Active participation is essential.</p>
      <div className="centered"><ApplyLink/></div>
    </div>
  </section>;
}
