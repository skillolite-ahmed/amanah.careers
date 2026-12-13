import { ApplyLink } from './Shared';
const steps = [
  { title: 'Tell Us About Yourself', description: 'Share your experience, career goals and employment preferences. We review your application and discuss how we can help.' },
  { title: 'Get Personalised Support', description: 'If we are a good fit, we agree on the service scope and terms, then begin your career support.' },
  { title: 'Move Forward Together', description: 'Review opportunities, connect and apply through your own accounts, with guidance and ongoing support.' },
];
export function Values() {
  return <section id="values" className="section process-section">
    <div className="container">
      <header className="section-heading centered"><span className="eyebrow">How it works</span><h2>Three Steps to Get Started.</h2></header>
      <ol className="steps-grid">{steps.map(({title,description},i)=><li key={title} className="step-card"><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
      <p className="process-note centered">We do the groundwork. You remain in control. Active participation is essential.</p>
      <div className="centered"><ApplyLink/></div>
    </div>
  </section>;
}
