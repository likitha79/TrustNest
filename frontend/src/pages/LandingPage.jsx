import MainLayout from '../layouts/MainLayout.jsx';
import Hero from '../components/landing/Hero.jsx';
import Features from '../components/landing/Features.jsx';
import HowItWorks from '../components/landing/HowItWorks.jsx';
import Security from '../components/landing/Security.jsx';
import Testimonials from '../components/landing/Testimonials.jsx';
import Faq from '../components/landing/Faq.jsx';
import CtaBanner from '../components/landing/CtaBanner.jsx';

/**
 * The complete public landing page, composed from focused section components.
 */
export default function LandingPage() {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <HowItWorks />
      <Security />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </MainLayout>
  );
}
