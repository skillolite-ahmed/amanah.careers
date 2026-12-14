import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Purpose } from './components/Purpose';
import { ActionKit } from './components/ActionKit';
import { Approach } from './components/Approach';
import { Values } from './components/Values';
import { Payment, EarlyAccess } from './components/EarlyAccess';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" data-amanah-release="v2.1-action-kit">
        <Hero />
        <Purpose />
        <Approach />
        <ActionKit />
        <Values />
        <Payment />
        <EarlyAccess />
      </main>
      <Footer />
    </>
  );
}
export { App };
