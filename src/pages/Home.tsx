import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Menu } from '../components/Menu';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-stone-800 font-sans selection:bg-red-200 selection:text-red-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Menu />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
