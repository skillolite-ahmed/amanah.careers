import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Purpose } from './components/Purpose';
import { Approach } from './components/Approach';
import { Values } from './components/Values';
import { Payment, EarlyAccess } from './components/EarlyAccess';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Purpose />
        <Approach />
        <Values />
        <Payment />
        <EarlyAccess />
      </main>
      <Footer />
    </>
  );
}
export { App };
