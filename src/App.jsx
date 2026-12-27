import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Menu, X, MessageCircle, Camera, Phone } from 'lucide-react';
import './styles.css';
import { FeaturedEdit, EverydayChapter, OccasionEdit, DetailChapter, ProductDialog } from './Showroom';
import { adjacentIndex } from './showroomMotion';

const A = '/assets/';
const SHOP = 'https://www.feragoldanddiamonds.com';
const WA = 'https://wa.me/919605949094';
const MAP = 'https://maps.app.goo.gl/bhdojCCjXBV5kR7Q7';
const collections = [
  { name: 'Rings', image: 'rings.webp', slug: 'rings' },
  { name: 'Necklaces', image: 'necklaces.webp', slug: 'necklaces ' },
  { name: 'Earrings', image: 'earrings.webp', slug: 'earings ' },
  { name: 'Bangles & Bracelets', image: 'bangles.webp', slug: 'bangles ' },
];
const image = (name) => window.__FERA_ASSETS__?.[name] || A + name;

function Brand({ footer = false }) {
  return <a href="#home" className={'brand ' + (footer ? 'brand-footer' : '')} aria-label="FERA Gold & Diamonds home">
    <span className="brand-symbol"><img src={image('brand-symbol.png')} alt="" /></span>
    <span className="brand-wordmark"><img src={image('brand-wordmark.png')} alt="FERA Gold & Diamonds" /></span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 70);
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    scroll(); window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('keydown', key);
    return () => {window.removeEventListener('scroll', scroll); window.removeEventListener('keydown', key);};
  }, []);
  return <header className={'header ' + (scrolled || open ? 'header-solid' : '')}>
    <Brand />
    <nav aria-label="Main navigation" className={open ? 'nav open' : 'nav'}>
      <a href="#collections" onClick={() => setOpen(false)}>Collections</a>
      <a href="#story" onClick={() => setOpen(false)}>Jewellery</a>
      <a href="#visit" onClick={() => setOpen(false)}>Visit Us</a>
    </nav>
    <div className="header-actions">
      <a href={WA} className="icon-link" target="_blank" rel="noreferrer" aria-label="Chat with FERA on WhatsApp"><MessageCircle size={22} strokeWidth={1.35} /></a>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>;
}

function useMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const scrollScenes = root.querySelectorAll('[data-scroll]');
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      scrollScenes.forEach(el => {
        const rect = el.getBoundingClientRect();
        const start = vh * 0.88;
        const progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height + vh * 0.55)));
        el.style.setProperty('--p', reduced.matches ? '0' : progress.toFixed(3));
      });
      const hero = root.querySelector('.hero');
      hero?.style.setProperty('--hero-p', reduced.matches ? '0' : (Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight))).toFixed(3));
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin:'0px 0px -20px 0px' }) : null;
    if (observer) {
      root.querySelectorAll('[data-reveal], [data-visual-reveal]').forEach(el => observer.observe(el));
      root.classList.add('motion-ready');
    }
    window.addEventListener('scroll', request, {passive:true}); window.addEventListener('resize', request); reduced.addEventListener('change', request); update();
    return () => {observer?.disconnect();root.classList.remove('motion-ready');cancelAnimationFrame(raf);window.removeEventListener('scroll', request);window.removeEventListener('resize', request);reduced.removeEventListener('change', request);};
  }, [rootRef]);
}

export default function App() {
  const root = useRef(null);
  const [filter, setFilter] = useState('All pieces');
  const [selection, setSelection] = useState(null);
  const openPiece = (piece, pieces = [piece]) => setSelection({pieces, index: Math.max(0, pieces.findIndex(p=>p.key===piece.key))});
  const navigatePiece = delta => setSelection(current => current && ({
    ...current, index: adjacentIndex(current.index, delta, current.pieces.length),
  }));
  useMotion(root);
  return <div ref={root}>
    <a className="skip-link" href="#main">Skip to content</a>
    <svg className="brand-filters" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {/* Convert the original dark ink to cream with true alpha, including the white paper background. */}
        <filter id="fera-brand-ink" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="matrix" values="0 0 0 0 .957  0 0 0 0 .882  0 0 0 0 .796  -.2126 -.7152 -.0722 0 1" />
          <feComponentTransfer><feFuncA type="linear" slope="1.18" intercept="-.08" /></feComponentTransfer>
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      </defs>
    </svg>
    <Header />
    <main id="main">
      <section className="hero" id="home" aria-labelledby="hero-heading">
        <div className="hero-media" aria-hidden="true">
          <img className="hero-satin" src={image('hero-satin.webp')} alt="" fetchPriority="high" />
          <img className="hero-necklace" src={image('hero-necklace.webp')} alt="" fetchPriority="high" />
        </div>
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1 id="hero-heading"><span>Elegance,</span><span>made</span><span>personal.</span></h1>
          <div className="gold-rule" />
          <p>Thoughtfully crafted gold and diamond jewellery for your everyday and beyond.</p>
          <a className="button button-gold" href="#collections">Explore collections <ArrowUpRight size={16} strokeWidth={1.6}/></a>
        </div>
        <a className="scroll-hint" href="#story" aria-label="Scroll to discover FERA"><ArrowDown size={19} strokeWidth={1.25} /></a>
      </section>

      <section className="story" id="story" data-scroll aria-labelledby="story-heading">
        <div className="story-macro"><img src={image('macro.webp')} alt="Close-up of a delicate gold chain and a diamond setting" loading="lazy" /></div>
        <div className="story-copy" data-reveal>
          <div className="gold-rule"/>
          <h2 id="story-heading">Light enough<br />for <em>every day.</em></h2>
          <p>Lightweight jewellery that brings effortless elegance to your everyday.</p>
        </div>
        <div className="story-hand"><img src={image('hand.webp')} alt="A delicate gold ring worn on a hand, showing its fine scale" loading="lazy" /></div>
      </section>

      <section className="signature" data-scroll aria-labelledby="signature-heading">
        <div className="signature-stage">
          <div className="ring-backdrop" />
          <img className="ring-art" src={image('ring-scene.webp')} alt="Delicate sculptural gold wave ring set with diamonds" loading="lazy" />
          <div className="ring-fade" />
          <div className="signature-copy" data-reveal>
            <h2 id="signature-heading"><span>Made to be</span>{' '}<span>lived in.</span></h2>
            <div className="gold-rule" />
            <p>Delicate. Modern. Effortlessly yours.</p>
          </div>
        </div>
      </section>

      <section className="collections" id="collections" aria-labelledby="collections-heading">
        <div className="section-heading" data-reveal><div className="gold-rule"/><h2 id="collections-heading">Our collections</h2><p>A curated world of fine gold and diamond jewellery.</p></div>
        <div className="collection-grid">
          {collections.map((c,i) => <a className="collection-tile" data-reveal style={{'--delay': (i%2)*100+'ms'}} href="#edit" onClick={() => setFilter(c.name)} key={c.slug}>
            <img src={image(c.image)} alt="" loading="lazy" />
            <span className="collection-overlay"/>
            <div className="collection-label"><span>{c.name}</span><span className="label-rule" /><ArrowUpRight className="tile-arrow" size={20} strokeWidth={1.45}/></div>
          </a>)}
        </div>
        <a className="view-all" href={SHOP + '/collections'} target="_blank" rel="noreferrer">View all collections <ArrowUpRight size={16}/></a>
      </section>

      <FeaturedEdit filter={filter} setFilter={setFilter} onOpen={openPiece}/>
      <EverydayChapter onExplore={()=>setFilter('All pieces')}/>
      <OccasionEdit onOpen={openPiece}/>
      <DetailChapter onOpen={openPiece}/>

      <section className="visit" id="visit" data-scroll aria-labelledby="visit-heading">
        <div className="visit-bg" />
        <div className="visit-copy" data-reveal>
          <MapPin size={29} strokeWidth={1.35} />
          <h2 id="visit-heading">Visit FERA in Erattupetta.</h2>
          <p>Experience our collections in person and find jewellery for the life you lead.</p>
          <div className="visit-actions">
            <a href={WA} className="button button-outline" target="_blank" rel="noreferrer"><MessageCircle size={18} strokeWidth={1.6}/> Enquire on WhatsApp</a>
            <a href={MAP} className="directions" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer">
      <Brand footer />
      <p>Erattupetta, Kottayam, Kerala<br/><span>Campaign and AI-refined images are illustrative. Original catalogue photographs are available separately.</span></p>
      <div className="footer-links">
        <a href="https://www.instagram.com/feragoldanddiamonds" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera size={20} strokeWidth={1.5}/></a>
        <a href="tel:+919605949094" aria-label="Call FERA"><Phone size={19} strokeWidth={1.5}/></a>
        <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={20} strokeWidth={1.5}/></a>
      </div>
    </footer>
    <ProductDialog selection={selection} onNavigate={navigatePiece} onClose={()=>setSelection(null)}/>
  </div>;
}
