import React from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md flex flex-col sm:flex-row items-center sm:items-center justify-between px-2 py-2 sm:px-8 sm:py-2 gap-2 sm:gap-0 transition-all">
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 w-full sm:w-auto">
          <img src="/logo-only-light.png" alt="FERA Logo" className="h-14 w-auto sm:h-14" />
          <img src="/text-only-light.png" alt="FERA Gold & Diamonds" className="h-12 w-auto sm:block" />
        </div>
        <a href="#contact-section" className="w-full sm:w-auto text-center text-white font-semibold px-4 py-2 rounded shadow hover:scale-105 transition-transform duration-200 bg-primary">Contact Us</a>
      </header>
      <div className="pt-24 mt-6 sm:pt-20 font-sans text-gray-800">
        <Home />
        <About />
        <div id="contact-section">
          <Contact />
        </div>
      </div>
      <footer className="bg-gray-100 text-gray-700 text-center px-4 py-6 mt-8 border-t border-gray-200">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm sm:text-base">
            <span className="block font-semibold">FERA GOLD AND DIAMONDS</span>
            <a href="https://g.co/kgs/GZW4NZT" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary block">20/117 Pazhayaparambil Arcade, Kurikkal Nagar, Erattupetta, 686001</a>
            <span className="block mt-1">Email: <a href="mailto:feragoldanddiamond@gmail.com" className="underline hover:text-primary">feragoldanddiamond@gmail.com</a></span>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-2">
            <span className="text-xs sm:text-sm">Follow us:</span>
            <div className="flex gap-3 justify-center">
              <a href="https://www.instagram.com/feragoldanddiamonds?igsh=amI5bGwzajVocm50" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-primary text-xl">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6 inline"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm4.25 2.25a6.25 6.25 0 1 1 0 12.5 6.25 6.25 0 0 1 0-12.5zm0 1.5a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5zm6.25 1.25a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg>
              </a>
              <a href="https://www.facebook.com/share/16YKGNhNDX/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-primary text-xl">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6 inline"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.325-.592 1.325-1.326V1.326C24 .592 23.405 0 22.675 0"/></svg>
              </a>
              <a href="https://youtube.com/@feragoldanddiamond?feature=shared" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-primary text-xl">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6 inline"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.112C19.692 3.5 12 3.5 12 3.5s-7.692 0-9.386.574a2.994 2.994 0 0 0-2.112 2.112C0 7.88 0 12 0 12s0 4.12.502 5.814a2.994 2.994 0 0 0 2.112 2.112C4.308 20.5 12 20.5 12 20.5s7.692 0 9.386-.574a2.994 2.994 0 0 0 2.112-2.112C24 16.12 24 12 24 12s0-4.12-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-4 text-xs text-gray-500">&copy; {new Date().getFullYear()} FERA GOLD AND DIAMONDS. All rights reserved.</div>
      </footer>
    </>
  );
}