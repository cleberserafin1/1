import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Curriculum from './components/Curriculum';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Instructor from './components/Instructor';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Curriculum />
        <Instructor />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;