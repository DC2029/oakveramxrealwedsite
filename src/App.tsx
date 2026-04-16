/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ImageAnalyzer from './components/ImageAnalyzer';
import ShaderPromo from './components/ShaderPromo';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-rich-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <div className="relative">
        <Services />
        <ImageAnalyzer />
        <ShaderPromo />
        <Portfolio />
        <Team />
        <Contact />
      </div>
      <Footer />
      <Chatbot />
    </div>
  );
}

