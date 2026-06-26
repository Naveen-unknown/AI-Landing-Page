import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TrustedCompanies from './components/TrustedCompanies/TrustedCompanies';
import Features from './components/Features/Features';
import Workflow from './components/Workflow/Workflow';
import Dashboard from './components/Dashboard/Dashboard';
import Statistics from './components/Statistics/Statistics';
import Pricing from './components/Pricing/Pricing';
import Testimonials from './components/Testimonials/Testimonials';
import FAQ from './components/FAQ/FAQ';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#172B36] text-[#F1F6F4] selection:bg-deep-saffron selection:text-oceanic-noir antialiased overflow-x-hidden font-inter">
      {/* Sticky Top Header Menu */}
      <Navbar />

      {/* Main Page Layout Sections */}
      <main>
        <Hero />
        <TrustedCompanies />
        <Features />
        <Workflow />
        <Dashboard />
        <Statistics />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      {/* Footer Branding Area */}
      <Footer />
    </div>
  );
}
