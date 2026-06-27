import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBand from './components/TrustBand';
import HowItWorks from './components/HowItWorks';
import Modes from './components/Modes';
import Safety from './components/Safety';
import Helpers from './components/Helpers';
import Quote from './components/Quote';
import Institutions from './components/Institutions';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import A11yToolbar from './components/A11yToolbar';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Nav />
      <main id="main">
        <Hero />
        <TrustBand />
        <HowItWorks />
        <Modes />
        <Safety />
        <Helpers />
        <Quote />
        <Institutions />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <A11yToolbar />
    </>
  );
}
