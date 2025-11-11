import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { CTASection } from './components/CTASection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesGridSection } from './components/ServicesGridSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navbar />
      <Hero />
      <ServicesSection />
      <AboutSection />
      <CTASection />
      <PortfolioSection />
      <ServicesGridSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}