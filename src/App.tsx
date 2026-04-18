/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Instagram, Mail, MapPin, Menu, Phone, Users, History, Target, Eye } from "lucide-react";
import { useState } from "react";

type Page = "home" | "about";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-pearl-primary font-sans selection:bg-pearl-text selection:text-white flex flex-col">
      {/* Header */}
      <header className="px-[60px] py-[40px] flex justify-between items-center z-50 bg-pearl-primary/80 backdrop-blur-md sticky top-0">
        <button 
          onClick={() => navigateTo("home")}
          className="logo text-[18px] font-bold tracking-[0.3em] uppercase hover:opacity-70 transition-opacity"
        >
          PERAL WHITE
        </button>
        <nav className="hidden md:block">
          <ul className="flex gap-10 list-none">
            <li>
              <button 
                onClick={() => navigateTo("home")} 
                className={`text-[13px] uppercase tracking-[0.1em] font-medium pb-1 transition-all ${currentPage === "home" ? "border-b border-pearl-text opacity-100" : "opacity-60 hover:opacity-100"}`}
              >
                Collection
              </button>
            </li>
            <li>
              <button 
                onClick={() => navigateTo("about")} 
                className={`text-[13px] uppercase tracking-[0.1em] font-medium pb-1 transition-all ${currentPage === "about" ? "border-b border-pearl-text opacity-100" : "opacity-60 hover:opacity-100"}`}
              >
                About Us
              </button>
            </li>
            <li><button className="text-[13px] uppercase tracking-[0.1em] font-medium opacity-60 hover:opacity-100 transition-opacity pb-1">Philosophy</button></li>
            <li><button className="text-[13px] uppercase tracking-[0.1em] font-medium opacity-60 hover:opacity-100 transition-opacity pb-1">Journal</button></li>
          </ul>
        </nav>
        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </header>

      <AnimatePresence mode="wait">
        {currentPage === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-grow"
          >
            <Home navigateTo={navigateTo} />
          </motion.div>
        ) : (
          <motion.div
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-grow"
          >
            <About />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

function Home({ navigateTo }: { navigateTo: (page: Page) => void }) {
  return (
    <>
      {/* Main Content (Hero) */}
      <main className="px-[60px] py-12 md:py-0 min-h-[calc(100vh-250px)] grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <div className="hero-content max-w-[440px]">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[48px] md:text-[72px] font-light leading-[1.1] mb-6 text-[#333]"
          >
            The Art of <br /> Essential Living.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[16px] leading-[1.6] text-[#666] mb-10"
          >
            Redefining minimalism through curated materials and silent design. Our 2024 collection explores the interaction between light and alabaster textures.
          </motion.p>
          <div className="cta-container flex gap-5">
            <button className="btn btn-primary bg-pearl-text text-white px-8 py-4 rounded-[4px] text-[12px] uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity">
              View Catalog
            </button>
            <button 
              onClick={() => navigateTo("about")}
              className="btn btn-secondary bg-transparent border border-[#DDD] px-8 py-4 rounded-[4px] text-[12px] uppercase tracking-[0.2em] font-semibold hover:bg-black/5 transition-colors"
            >
              Our Story
            </button>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-visual hero-visual-card relative h-[500px] flex items-center justify-center overflow-hidden"
        >
          <div className="dot-pattern absolute top-5 right-5">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="dot" />
            ))}
          </div>
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="visual-sphere w-[240px] h-[240px] md:w-[300px] md:h-[300px] rounded-full" 
          />
        </motion.div>
      </main>

      {/* Feature Bar */}
      <div className="feature-bar bg-white px-[60px] py-[40px] grid grid-cols-1 md:grid-cols-3 border-t border-[#EEE] gap-8 md:gap-0">
        <div className="feature-item flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.15em] text-pearl-accent font-bold">01. Materiality</span>
          <p className="text-[14px] text-[#444]">Hand-selected Italian marble and matte ceramic finishes.</p>
        </div>
        <div className="feature-item flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.15em] text-pearl-accent font-bold">02. Precision</span>
          <p className="text-[14px] text-[#444]">Engineered tolerances within 0.1mm for seamless assembly.</p>
        </div>
        <div className="feature-item flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-[0.15em] text-pearl-accent font-bold">03. Sustainability</span>
          <p className="text-[14px] text-[#444]">Zero-waste production cycle and ethical sourcing.</p>
        </div>
      </div>
    </>
  );
}

function About() {
  return (
    <div className="px-[60px] py-16">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-pearl-accent font-bold mb-4 block">Our Story</span>
          <h2 className="text-[48px] md:text-[64px] font-light leading-tight mb-8">Purity in Every <br /> Detail.</h2>
          <div className="w-20 h-1 bg-pearl-text mx-auto mt-8" />
        </motion.div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div className="hero-visual hero-visual-card h-[400px] flex items-center justify-center p-12">
             <History className="w-24 h-24 text-pearl-accent/20" />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-medium tracking-tight">Our History</h3>
            <p className="text-[#666] leading-relaxed">
              Founded in 1994, Peral White was born from a singular vision: to strip away the noise of conventional design and reveal the quiet elegance of material truth. What started as a small atelier in Geneva has evolved into a global benchmark for minimalist luxury.
            </p>
            <p className="text-[#666] leading-relaxed">
              For three decades, we have collaborated with the world's most discerning architects and designers to create spaces that serve as sanctuaries of clarity.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32 md:flex-row-reverse">
          <div className="space-y-12 md:order-1 order-2">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Target className="w-6 h-6 text-pearl-accent" />
                <h3 className="text-xl font-medium tracking-tight">Mission</h3>
              </div>
              <p className="text-[#666] leading-relaxed">
                To engineer environments and objects that promote essential living through unparalleled precision and timeless materiality.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Eye className="w-6 h-6 text-pearl-accent" />
                <h3 className="text-xl font-medium tracking-tight">Vision</h3>
              </div>
              <p className="text-[#666] leading-relaxed">
                To become the global standard-bearer for "silent design"—where the presence of the maker is invisible, and the beauty of the form is absolute.
              </p>
            </div>
          </div>
          <div className="hero-visual hero-visual-card h-[400px] flex items-center justify-center p-12 md:order-2 order-1">
             <motion.div 
               animate={{ scale: [1, 1.05, 1] }} 
               transition={{ duration: 4, repeat: Infinity }}
               className="visual-sphere w-48 h-48 rounded-full" 
             />
          </div>
        </section>

        <section className="mb-32">
          <div className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.3em] text-pearl-accent font-bold mb-4 block underline underline-offset-8">The Team</span>
            <h3 className="text-3xl font-light">The Minds Behind the Silence</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Eliza Peral", role: "Creative Director", icon: <Users className="w-8 h-8"/> },
              { name: "Marc Auban", role: "Chief Engineer", icon: <Users className="w-8 h-8"/> },
              { name: "Sophie Chen", role: "Sustainability Lead", icon: <Users className="w-8 h-8"/> }
            ].map((member, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-10 border border-[#EEE] rounded-[4px] bg-white hover:shadow-xl transition-all text-center"
              >
                <div className="w-20 h-20 bg-[#F8F9FA] rounded-full mx-auto mb-6 flex items-center justify-center text-pearl-accent/30">
                  {member.icon}
                </div>
                <h4 className="text-xl font-medium mb-1">{member.name}</h4>
                <p className="text-sm text-pearl-accent tracking-widest uppercase">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-pearl-text text-white py-16 px-[60px] mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="space-y-8">
          <div>
            <span className="text-xl tracking-[0.2em] font-bold block mb-4">PERAL WHITE</span>
            <p className="opacity-40 max-w-xs text-sm">
              Excellence in minimal design and luxury curation. Global headquarters in Geneva.
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
              <Mail className="w-4 h-4" />
              <span className="text-sm">atelier@peralwhite.com</span>
            </div>
            <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
              <Phone className="w-4 h-4" />
              <span className="text-sm">+41 22 555 0192</span>
            </div>
            <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Rue du Rhône 12, Geneva, CH</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <span className="text-[10px] tracking-widest uppercase opacity-30 font-bold">Connect</span>
            <div className="flex gap-4 items-center">
              <a href="#" className="p-2 border border-white/20 rounded-full hover:bg-white hover:text-pearl-text transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="space-y-4 text-right">
            <span className="text-[10px] tracking-widest uppercase opacity-30 font-bold">Legal</span>
            <ul className="space-y-2 text-sm opacity-60">
              <li><a href="#" className="hover:opacity-100">Privacy</a></li>
              <li><a href="#" className="hover:opacity-100">Terms</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-white/10 text-center text-[10px] tracking-widest uppercase opacity-30">
        &copy; 2026 Peral White Atelier. Designed with Precision.
      </div>
    </footer>
  );
}

