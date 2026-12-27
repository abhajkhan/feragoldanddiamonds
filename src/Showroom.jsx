import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { catalog, featuredKeys, occasionKeys } from './catalog';
import './showroom.css';

const SHOP = 'https://www.feragoldanddiamonds.com';
const WA = 'https://wa.me/919605949094';
const filters = ['All pieces', 'Rings', 'Necklaces', 'Earrings', 'Bangles & Bracelets'];
const getPieces = keys => keys.map(key => catalog.find(piece => piece.key === key)).filter(Boolean);
const productURL = piece => SHOP + '/collections/' + encodeURIComponent(piece.id);
const picture = name => window.__FERA_ASSETS__?.[name] || '/assets/' + name;
const imageAlt = p => p.category === 'Earrings'
  ? 'FERA catalogue photograph of a display tray of earrings'
  : 'FERA catalogue photograph of ' + p.name.toLowerCase();

function ProductCard({ piece, onOpen }) {
  return <button className="showroom-piece" onClick={() => onOpen(piece)} aria-label={piece.name + ', reference ' + piece.reference + ', view details'}>
    <span className="showroom-photo">
      <img src={picture(piece.image)} loading="lazy" decoding="async" alt={imageAlt(piece)} width="680" height="850" />
      <span className="showroom-photo-action" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.4}/></span>
    </span>
    <span className="showroom-caption"><span>{piece.name}</span><small>View details <ArrowUpRight size={12}/></small></span>
  </button>;
}

function Gallery({ pieces, label, onOpen, filterKey }) {
  const rail = useRef(null);
  const [bounds, setBounds] = useState({ start:true, end:false });
  useEffect(() => {
    const el = rail.current;
    const sync = () => setBounds({start:el.scrollLeft < 4, end:el.scrollLeft + el.clientWidth >= el.scrollWidth - 4});
    el.scrollLeft = 0;
    sync();
    el.addEventListener('scroll', sync, {passive:true});
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => {el.removeEventListener('scroll', sync); observer.disconnect();};
  }, [filterKey, pieces.length]);
  const move = direction => {
    const el = rail.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({left:direction * el.clientWidth * .82, behavior:reduce ? 'auto' : 'smooth'});
  };
  return <div className="showroom-gallery">
    <div className="showroom-rail" ref={rail} aria-label={label} tabIndex={0}>
      {pieces.map(piece => <ProductCard key={piece.key} piece={piece} onOpen={onOpen}/>)}
    </div>
    <div className="showroom-controls">
      <span className="showroom-count">{pieces.length} catalogue {pieces.length === 1 ? 'view' : 'views'}</span>
      <div className="showroom-arrows">
        <button disabled={bounds.start} aria-label={'Previous ' + label} onClick={() => move(-1)}><ArrowLeft size={20} strokeWidth={1.4}/></button>
        <button disabled={bounds.end} aria-label={'Next ' + label} onClick={() => move(1)}><ArrowRight size={20} strokeWidth={1.4}/></button>
      </div>
    </div>
  </div>;
}

export function FeaturedEdit({ filter, setFilter, onOpen }) {
  const selected = filter === 'All pieces' ? getPieces(featuredKeys) : catalog.filter(p => p.category === filter);
  return <section id="edit" className="showroom showroom-featured" aria-labelledby="edit-heading">
    <div className="showroom-wrap">
      <div className="showroom-heading" data-reveal>
        <div>
          <div className="gold-rule"/>
          <h2 id="edit-heading">The FERA <em>Edit.</em></h2>
          <p>Discover a selection from our jewellery catalogue.</p>
        </div>
        <a className="showroom-link" href={SHOP+'/collections'} target="_blank" rel="noreferrer">Explore the full collection <ArrowUpRight size={15}/></a>
      </div>
      <div className="showroom-filters" role="group" aria-label="Filter catalogue">
        {filters.map(f => <button key={f} className={filter===f?'active':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
      </div>
      <Gallery pieces={selected} label="FERA Edit" onOpen={onOpen} filterKey={filter}/>
    </div>
  </section>;
}

export function EverydayChapter({ onExplore }) {
  return <section className="everyday-chapter" data-scroll aria-labelledby="everyday-heading">
    <div className="everyday-visual">
      <img src={picture('hand.webp')} loading="lazy" alt="Illustrative campaign image of a hand wearing a delicate ring"/>
      <div className="everyday-visual-accent"/>
    </div>
    <div className="everyday-copy" data-reveal>
      <div className="gold-rule"/>
      <h2 id="everyday-heading">A little gold.<br/><em>Every day.</em></h2>
      <p>Lightweight jewellery for the quiet moments, the everyday routines and everything in between.</p>
      <a className="showroom-link" href="#edit" onClick={onExplore}>Find your everyday piece <ArrowUpRight size={16}/></a>
    </div>
  </section>;
}

export function OccasionEdit({ onOpen }) {
  return <section className="showroom showroom-occasion" aria-labelledby="occasion-heading" id="occasions">
    <div className="showroom-wrap">
      <div className="showroom-heading" data-reveal>
        <div>
          <div className="gold-rule"/>
          <h2 id="occasion-heading">For life's <em>special moments.</em></h2>
          <p>Something personal for celebrations, thoughtful gifting and the moments worth keeping.</p>
        </div>
      </div>
      <Gallery pieces={getPieces(occasionKeys)} label="occasion collection" onOpen={onOpen} filterKey="occasions"/>
      <a href={SHOP+'/collections'} className="showroom-link occasion-link" target="_blank" rel="noreferrer">Discover more jewellery <ArrowUpRight size={16}/></a>
    </div>
  </section>;
}

export function DetailChapter({ onOpen }) {
  const piece = catalog.find(p=>p.key==='rings-3');
  return <section className="detail-chapter" data-scroll aria-labelledby="detail-heading">
    <div className="detail-copy" data-reveal>
      <div className="gold-rule"/>
      <h2 id="detail-heading">Beauty in<br/><em>the details.</em></h2>
      <p>Take a closer look. Find a design that feels like you, and ask our team about its details.</p>
      <button className="showroom-link" onClick={()=>onOpen(piece)}>Discover this design <ArrowUpRight size={16}/></button>
    </div>
    <button className="detail-visual" onClick={()=>onOpen(piece)} aria-label="View this ring from the FERA catalogue">
      <img src={picture(piece.image)} loading="lazy" alt={imageAlt(piece)} />
      <span><ArrowUpRight size={24} strokeWidth={1.3}/></span>
    </button>
  </section>;
}

export function ProductDialog({ piece, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!piece || !dialog.current) return;
    const element = dialog.current;
    const original = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow='hidden';
    if (!element.open) element.showModal();
    return () => {
      if (element.open) element.close();
      document.body.style.overflow=overflow;
      original?.focus({preventScroll:true});
    };
  }, [piece]);
  if (!piece) return null;
  const text = 'Hi FERA! I am interested in '+(piece.category==='Earrings'?'this earring selection':'this jewellery design')+' (catalogue reference '+piece.reference+'). Could you please confirm availability and share more details?\n'+productURL(piece);
  return <dialog ref={dialog} className="product-dialog" aria-labelledby="product-title"
    onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===dialog.current)onClose();}}>
    <div className="product-dialog-inner">
      <button className="product-close" aria-label="Close product details" onClick={onClose} autoFocus><X size={24} strokeWidth={1.5}/></button>
      <div className="product-dialog-image"><img src={picture(piece.image)} alt={imageAlt(piece)}/></div>
      <div className="product-dialog-copy">
        <p className="product-category">{piece.category}</p>
        <h2 id="product-title">{piece.name}</h2>
        <p className="product-ref">Catalogue reference: {piece.reference}</p>
        <p>{piece.category==='Earrings'?'Ask our team about the designs in this selection.':'Ask our team about this design, its specifications and current availability.'}</p>
        <a className="button product-enquire" target="_blank" rel="noreferrer" href={WA+'?text='+encodeURIComponent(text)}><MessageCircle size={18} strokeWidth={1.5}/> Enquire on WhatsApp</a>
        <a className="showroom-link" href={productURL(piece)} target="_blank" rel="noreferrer">View original catalogue <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </dialog>;
}
