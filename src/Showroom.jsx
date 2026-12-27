import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { catalog, featuredKeys } from './catalog';
import { refinedCatalog, refinedFeaturedKeys, refinedOccasionKeys } from './refinedCatalog';
import './showroom.css';

const SHOP = 'https://www.feragoldanddiamonds.com';
const WA = 'https://wa.me/919605949094';
const filters = ['All pieces', 'Rings', 'Necklaces', 'Earrings', 'Bangles & Bracelets'];
const getPieces = (keys, collection = refinedCatalog) => keys.map(key => collection.find(piece => piece.key === key)).filter(Boolean);
const ordered = (keys, collection) => [...getPieces(keys, collection), ...collection.filter(p => !keys.includes(p.key))];
const originalFor = piece => piece.sourceKey ? catalog.find(p => p.key === piece.sourceKey) : null;
const productURL = piece => SHOP + '/collections/' + encodeURIComponent(piece.id);
const picture = name => window.__FERA_ASSETS__?.[name] || '/assets/' + name;
const imageAlt = p => p.previewCode ? 'AI-refined preview of ' + p.name.toLowerCase() : p.category === 'Earrings'
  ? 'FERA catalogue photograph of a display tray of earrings'
  : 'FERA catalogue photograph of ' + p.name.toLowerCase();

function ProductCard({ piece, onOpen }) {
  return <button className="showroom-piece" onClick={() => onOpen(piece)} aria-label={piece.name + ', ' + (piece.previewCode || piece.reference) + ', view details'}>
    <span className="showroom-photo">
      <img src={picture(piece.thumbnail || piece.image)}
        srcSet={piece.thumbnail && !window.__FERA_ASSETS__ ? picture(piece.thumbnail)+' 480w, '+picture(piece.image)+' 960w' : undefined}
        sizes="(max-width: 600px) 44vw, (max-width: 850px) 29vw, (max-width: 1600px) 22vw, 350px"
        loading="lazy" decoding="async" alt={imageAlt(piece)} width="480" height="600" />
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
      <span className="showroom-count">{pieces.length} {pieces[0]?.previewCode ? 'design previews' : 'catalogue views'}</span>
      <div className="showroom-arrows">
        <button disabled={bounds.start} aria-label={'Previous ' + label} onClick={() => move(-1)}><ArrowLeft size={20} strokeWidth={1.4}/></button>
        <button disabled={bounds.end} aria-label={'Next ' + label} onClick={() => move(1)}><ArrowRight size={20} strokeWidth={1.4}/></button>
      </div>
    </div>
  </div>;
}

export function FeaturedEdit({ filter, setFilter, onOpen }) {
  const [mode, setMode] = useState('refined');
  const collection = mode === 'refined' ? ordered(refinedFeaturedKeys, refinedCatalog) : ordered(featuredKeys, catalog);
  const selected = filter === 'All pieces' ? collection : collection.filter(p => p.category === filter);
  return <section id="edit" className="showroom showroom-featured" aria-labelledby="edit-heading">
    <div className="showroom-wrap">
      <div className="showroom-heading" data-reveal>
        <div>
          <div className="gold-rule"/>
          <h2 id="edit-heading">The FERA <em>Edit.</em></h2>
          <p>Discover designs for everyday elegance and special moments.</p>
        </div>
        <a className="showroom-link" href={SHOP+'/collections'} target="_blank" rel="noreferrer">Explore the full collection <ArrowUpRight size={15}/></a>
      </div>
      <div className="showroom-view-bar">
        <div className="showroom-view-switch" role="group" aria-label="Image presentation">
          <button aria-pressed={mode === 'refined'} onClick={()=>setMode('refined')}>Refined previews</button>
          <button aria-pressed={mode === 'original'} onClick={()=>setMode('original')}>Original catalogue</button>
        </div>
        <p>{mode === 'refined' ? 'AI-refined imagery. Confirm exact designs with FERA.' : 'Original FERA catalogue photographs.'}</p>
      </div>
      <div className="showroom-filters" role="group" aria-label="Filter catalogue">
        {filters.map(f => <button key={f} className={filter===f?'active':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
      </div>
      <Gallery pieces={selected} label="FERA Edit" onOpen={onOpen} filterKey={mode + ':' + filter}/>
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
          <p>Something personal for celebrations, thoughtful gifting and the moments worth keeping. AI-refined design previews.</p>
        </div>
      </div>
      <Gallery pieces={getPieces(refinedOccasionKeys)} label="occasion collection" onOpen={onOpen} filterKey="occasions"/>
      <a href={SHOP+'/collections'} className="showroom-link occasion-link" target="_blank" rel="noreferrer">Discover more jewellery <ArrowUpRight size={16}/></a>
    </div>
  </section>;
}

export function DetailChapter({ onOpen }) {
  const piece = refinedCatalog.find(p=>p.key==='preview-rings-01');
  return <section className="detail-chapter" data-scroll aria-labelledby="detail-heading">
    <div className="detail-copy" data-reveal>
      <div className="gold-rule"/>
      <h2 id="detail-heading">Beauty in<br/><em>the details.</em></h2>
      <p>Take a closer look. Find a design that feels like you, and ask our team about its details.</p>
      <button className="showroom-link" onClick={()=>onOpen(piece)}>Discover this design <ArrowUpRight size={16}/></button>
    </div>
    <button className="detail-visual" onClick={()=>onOpen(piece)} aria-label="View this ring design preview">
      <img src={picture(piece.image)} loading="lazy" alt={imageAlt(piece)} />
      <span><ArrowUpRight size={24} strokeWidth={1.3}/></span>
    </button>
  </section>;
}

export function ProductDialog({ piece, onClose }) {
  const dialog = useRef(null);
  const [showOriginal, setShowOriginal] = useState(false);
  useEffect(() => { setShowOriginal(false); }, [piece]);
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
  const source = originalFor(piece);
  const refined = Boolean(piece.previewCode);
  const displayed = showOriginal && source ? source : piece;
  const originalLink = refined ? (source ? productURL(source) : SHOP + '/collections') : productURL(piece);
  const text = refined
    ? 'Hi FERA! I am interested in the ' + piece.name.toLowerCase() + ' shown in the digital showroom (preview ' + piece.previewCode + '). Please confirm the actual design and availability.' + (source ? '\nPossible source reference: ' + source.reference + '\n' + originalLink : '')
    : 'Hi FERA! I am interested in '+(piece.category==='Earrings'?'this earring selection':'this jewellery design')+' (catalogue reference '+piece.reference+'). Could you please confirm availability and share more details?\n'+originalLink;
  return <dialog ref={dialog} className="product-dialog" aria-labelledby="product-title"
    onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===dialog.current)onClose();}}>
    <div className="product-dialog-inner">
      <button className="product-close" aria-label="Close product details" onClick={onClose} autoFocus><X size={24} strokeWidth={1.5}/></button>
      <div className={'product-dialog-image' + (refined && !showOriginal ? ' refined' : '')}>
        <img src={picture(displayed.image)} alt={imageAlt(displayed)}/>
        {source && <div className="product-image-switch" role="group" aria-label="Compare image">
          <button aria-pressed={!showOriginal} onClick={()=>setShowOriginal(false)}>Refined</button>
          <button aria-pressed={showOriginal} onClick={()=>setShowOriginal(true)}>Possible original</button>
        </div>}
      </div>
      <div className="product-dialog-copy">
        <p className="product-category">{piece.category}</p>
        <h2 id="product-title">{piece.name}</h2>
        <p className="product-ref">{refined ? 'Showroom preview: ' + piece.previewCode : 'Catalogue reference: ' + piece.reference}</p>
        {refined && <p className="product-note">AI-refined presentation; details may differ from the actual jewellery. {source ? 'A possible source photograph is available for comparison.' : 'Ask FERA to identify the actual design.'}</p>}
        <p>{piece.category==='Earrings'&&!refined?'Ask our team about the designs in this selection.':'Ask our team about this design, its specifications and current availability.'}</p>
        <a className="button product-enquire" target="_blank" rel="noreferrer" href={WA+'?text='+encodeURIComponent(text)}><MessageCircle size={18} strokeWidth={1.5}/> Enquire on WhatsApp</a>
        <a className="showroom-link" href={originalLink} target="_blank" rel="noreferrer">{refined && source ? "View possible source listing" : "View original catalogue"} <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </dialog>;
}
