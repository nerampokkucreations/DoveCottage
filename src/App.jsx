import React, { useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BedDouble, CalendarDays, CheckCircle2,
  ChevronDown, Clock3, Coffee, MapPin, Menu, MessageCircle, Navigation,
  ShieldCheck, Sparkles, Trees, Users, Wifi, X, CarFront, Waves, Landmark,
  Camera, Sun, Phone, Mail, ChevronLeft, ChevronRight, ExternalLink
} from 'lucide-react';
import { siteConfig } from './config/siteConfig';
import { attractions, mapsSearch } from './data/attractions';
import { gallery } from './data/gallery';

const today = new Date();
const localDate = (d) => {
  const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10);
};
const todayString = localDate(today);
const navItems = [['Our story', '#story'], ['Stay', '#stay'], ['Explore', '#attractions'], ['Gallery', '#gallery'], ['Contact', '#contact']];

function WhatsAppLink({ children, className = '', message = 'Hello Dove Cottage! I would like to enquire about a stay. Please share availability and rates. Thank you.' }) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!number) return <span className={className}>WhatsApp contact will be added by the property owner.</span>;
  return <a className={className} href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">{children}</a>;
}

function Header({ onBook }) {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <a className="brand" href="#home" aria-label="Dove Cottage home">
      <span className="brand-mark">d</span><span className="brand-name">DOVE COTTAGE<small>CHERAI · KERALA</small></span>
    </a>
    <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
      {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <button className="header-cta" onClick={() => { setOpen(false); onBook(); }}>Enquire now <ArrowUpRight size={16}/></button>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Hero({ onBook }) {
  return <section className="hero" id="home">
    <div className="hero-bg" />
    <div className="hero-overlay" />
    <div className="hero-content">
      <span className="eyebrow eyebrow-light"><i/> A WARM WELCOME IN CHERAI</span>
      <h1>Your peaceful<br/><em>escape by the coast.</em></h1>
      <p>Experience comfort, warm hospitality and unforgettable coastal moments at Dove Cottage, Cherai Beach.</p>
      <div className="hero-actions">
        <button className="btn btn-cream" onClick={onBook}>Enquire about your stay <ArrowRight size={17}/></button>
        <a className="hero-text-link" href="#story">Discover Dove Cottage <ArrowDown size={15}/></a>
      </div>
    </div>
    <div className="hero-bottom"><span><MapPin size={14}/> CHERAI BEACH, KERALA</span><span>A LITTLE SPACE TO SLOW DOWN</span></div>
  </section>;
}

function Intro() {
  return <section className="intro section-pad" id="story">
    <div className="intro-photo-wrap">
      <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Illustrative warm and welcoming interior" loading="lazy"/>
      <span className="photo-note">A PLACE TO<br/>FEEL AT EASE</span>
      <small className="image-disclaimer">Illustrative image · replace with property photo</small>
    </div>
    <div className="intro-copy">
      <span className="eyebrow">A HOME BY THE COAST</span>
      <h2>Welcome to<br/>Dove <em>Cottage.</em></h2>
      <p className="lead">A welcoming place to relax and reconnect with the beauty of Kerala's coastline.</p>
      <p>Located along Cherai Beach–Munambam Road, Dove Cottage is a place to begin your Cherai getaway. Whether you are travelling with family, taking a quiet break or exploring the coast, make time for comfortable moments and the charm of the neighbourhood.</p>
      <div className="intro-points"><span><CheckCircle2/> Welcoming atmosphere</span><span><CheckCircle2/> Coastal location</span><span><CheckCircle2/> Nearby local attractions</span></div>
      <a className="underlined-link" href="#stay">Explore your stay <ArrowUpRight size={16}/></a>
    </div>
  </section>;
}

const amenityIcons = [<ShieldCheck/>, <Wifi/>, <CarFront/>, <BedDouble/>, <Trees/>, <Waves/>];
function Stay() {
  return <section className="stay section-pad" id="stay">
    <div className="section-heading">
      <div><span className="eyebrow">REST EASY</span><h2>Find your comfortable<br/><em>stay in Cherai.</em></h2></div>
      <p>Take a look at the accommodation details and contact the host to confirm the room setup, dates and current rate.</p>
    </div>
    <div className="room-card">
      <div className="room-photo">
        <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85" alt="Illustrative bedroom photograph, not a verified Dove Cottage room" loading="lazy"/>
        <span className="photo-label">ROOM IMAGE · ILLUSTRATIVE</span>
      </div>
      <div className="room-info">
        <span className="eyebrow">ACCOMMODATION</span>
        <h3>{siteConfig.room.name}</h3>
        <p>A comfortable accommodation option for guests planning a stay near Cherai Beach. Ask the host about the current room configuration and occupancy.</p>
        <div className="room-facts"><span><Users/> Guest capacity: confirm with host</span><span><BedDouble/> Bed configuration: confirm with host</span></div>
        <div className="reference-price">
          <small>SUPPLIED LISTING PRICE REFERENCE · NOT A LIVE RATE</small>
          <strong>₹{siteConfig.room.referenceBasePrice.toLocaleString('en-IN')} <small>+ ₹{siteConfig.room.referenceTaxes} taxes</small></strong>
          <span>{siteConfig.room.referenceStay} · Reference total ₹{siteConfig.room.referenceTotal.toLocaleString('en-IN')}</span>
        </div>
        <p className="price-note">{siteConfig.room.note} Prices and availability may change. Contact the property to confirm your dates and total price.</p>
        <a className="btn btn-dark" href="#contact">Enquire about this room <ArrowRight size={16}/></a>
      </div>
    </div>
    <div className="amenity-heading"><span className="eyebrow">FACILITIES TO CONFIRM</span><p>These amenities have appeared in public listing information. Please verify current availability with the owner before publishing as confirmed facilities.</p></div>
    <div className="amenities">{siteConfig.listedFacilitiesToConfirm.map((item, i) => <div className="amenity" key={item}>{amenityIcons[i] || <Sparkles/>}<span>{item}</span></div>)}</div>
    <div className="breakfast-note"><div className="breakfast-icon"><Coffee/></div><div><b>Breakfast information</b><p>Please ask the host whether breakfast is currently offered and whether it is included in your selected rate. We do not assume it is complimentary.</p></div></div>
  </section>;
}

function Attractions() {
  return <section className="attractions section-pad" id="attractions">
    <div className="section-heading">
      <div><span className="eyebrow eyebrow-light">BEYOND YOUR STAY</span><h2>Explore the beauty<br/><em>around Cherai.</em></h2></div>
      <p>From sandy shores to local heritage and coastal life, discover places to explore during your time in this part of Kerala.</p>
    </div>
    <div className="attraction-grid">
      {attractions.map((item, index) => <article className="attraction-card" key={item.name}>
        <a className="attraction-image" href={mapsSearch(item.name)} target="_blank" rel="noreferrer" aria-label={`Find ${item.name} on Google Maps`}>
          <img src={item.image} alt={`Illustrative image representing ${item.name}`} loading="lazy"/>
          <span className="attraction-number">{String(index + 1).padStart(2, '0')}</span>
        </a>
        <div className="attraction-copy"><span>{item.category}</span><h3>{item.name}</h3><p>{item.description}</p>
          {item.verify && <small className="verify-note">Exact identity and public access need local verification.</small>}
          <a href={mapsSearch(item.name)} target="_blank" rel="noreferrer" className="card-link">Explore location <ArrowUpRight size={15}/></a>
        </div>
      </article>)}
    </div>
    <p className="attraction-footnote">Distances, travel times, opening hours and entry fees are not displayed because they have not been verified. Please check local conditions before travelling. Respect local customs at places of worship and heritage sites.</p>
  </section>;
}

function Itinerary() {
  const items = [
    ['MORNING', 'A gentle start', 'Enjoy breakfast if arranged with the host, then take a relaxed walk along Cherai Beach.'],
    ['LATE MORNING', 'Local stories', 'Explore a nearby cultural or heritage landmark at your own pace.'],
    ['AFTERNOON', 'Coastal flavours', 'Discover local food options and enjoy the slower rhythm of the neighbourhood.'],
    ['EVENING', 'Sea and sunset', 'Visit the Munambam coastal area and enjoy the views where conditions are safe.']
  ];
  return <section className="itinerary section-pad" id="experience">
    <div className="itinerary-head"><span className="eyebrow">A DAY AT YOUR OWN PACE</span><h2>Make every moment<br/><em>feel like yours.</em></h2><p>A suggested one-day Cherai experience. This is an independent idea, not an organised tour or an included service.</p></div>
    <div className="timeline">{items.map(([time, title, desc], i) => <div className="timeline-item" key={time}><span className="timeline-no">0{i+1}</span><div><small>{time}</small><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
  </section>;
}

function Gallery() {
  const [active, setActive] = useState(null);
  const close = () => setActive(null);
  return <section className="gallery-section section-pad" id="gallery">
    <div className="section-heading"><div><span className="eyebrow">A GLIMPSE OF THE COAST</span><h2>Moments worth<br/><em>looking forward to.</em></h2></div><p>These are illustrative images for the website design, not verified photographs of Dove Cottage. Replace them with original owner-approved photographs before launch.</p></div>
    <div className="gallery-grid">{gallery.map((item, i) => <button className={`gallery-tile gallery-tile-${i+1}`} key={item.title} onClick={() => setActive(i)} aria-label={`Open image: ${item.title}`}><img src={item.image} alt={item.title} loading="lazy"/><span>{item.title}</span></button>)}</div>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={close}>
      <button className="lightbox-close" onClick={close} aria-label="Close gallery"><X/></button>
      <button className="lightbox-prev" onClick={e => {e.stopPropagation();setActive((active + gallery.length - 1) % gallery.length);}} aria-label="Previous image"><ChevronLeft/></button>
      <img src={gallery[active].image} alt={gallery[active].title} onClick={e => e.stopPropagation()}/>
      <button className="lightbox-next" onClick={e => {e.stopPropagation();setActive((active + 1) % gallery.length);}} aria-label="Next image"><ChevronRight/></button>
      <p>{gallery[active].title} · illustrative image</p>
    </div>}
  </section>;
}

function Location() {
  return <section className="location section-pad" id="location">
    <div className="location-copy"><span className="eyebrow">FIND US IN CHERAI</span><h2>A little closer<br/>to <em>the coast.</em></h2>
      <p>Find Dove Cottage along Cherai Beach–Munambam Road, Cherai, Kerala, India.</p>
      <div className="address"><MapPin/><span>{siteConfig.address}<br/>Kerala {siteConfig.postalCode}, India</span></div>
      <a className="underlined-link" href={siteConfig.googleMapsSearch} target="_blank" rel="noreferrer">Search on Google Maps <ArrowUpRight size={16}/></a>
      <p className="location-note">This link opens a Google Maps search, not a verified exact property pin. Confirm the property's precise map location with the owner.</p>
    </div>
    <div className="map-panel"><div className="map-visual"><div className="map-sea"/><div className="map-coast"/><span className="map-sea-label">ARABIAN SEA</span><span className="map-road-label">CHERAI · MUNAMBAM ROAD</span><span className="map-pin"><MapPin/></span><span className="map-place">Dove Cottage<small>Cherai, Kerala</small></span></div><a className="map-bottom" href={siteConfig.googleMapsSearch} target="_blank" rel="noreferrer">Open directions <Navigation size={15}/></a></div>
  </section>;
}

function BookingForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', checkIn: '', checkOut: '', guests: '2', message: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const minOut = form.checkIn || todayString;
  const update = (key, value) => { setForm(old => ({ ...old, [key]: value })); setError(''); setNotice(''); };
  const validPhone = /^[+0-9\s()-]{7,18}$/.test(form.phone.trim());
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!validPhone) return setError('Please enter a valid phone number.');
    if (form.checkIn && form.checkIn < todayString) return setError('Check-in date cannot be in the past.');
    if (form.checkOut && form.checkIn && form.checkOut <= form.checkIn) return setError('Check-out must be after check-in.');
    if (form.checkOut && !form.checkIn) return setError('Please choose a check-in date first.');
    if (!form.guests || Number(form.guests) < 1 || Number(form.guests) > 20) return setError('Please choose a valid guest count.');
const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }).format(new Date(`${value}T00:00:00`))
    : 'Flexible / to discuss';

const text = `Hello *Dove Cottage Team!* 👋

I'm interested in booking a stay at *Dove Cottage, Cherai Beach.*

*GUEST DETAILS*
━━━━━━━━━━━━━━━━
👤 *Name:* ${form.name.trim()}
📞 *Phone:* ${form.phone.trim()}
✉️ *Email:* ${form.email.trim() || 'Not provided'}

*STAY DETAILS*
━━━━━━━━━━━━━━━━
📅 *Check-in:* ${formatDate(form.checkIn)}
📅 *Check-out:* ${formatDate(form.checkOut)}
👥 *Number of Guests:* ${form.guests}

*MY ENQUIRY*
━━━━━━━━━━━━━━━━
${form.message.trim() || 'Is a room available for these dates? Please share the availability and booking details.'}

Thank you! Looking forward to hearing from you. 😊

_This is a booking enquiry only. My reservation will be confirmed once I receive confirmation from the host._`;    const number = siteConfig.whatsappNumber.replace(/\D/g, '');
    if (!number) return setError('The property WhatsApp number has not been configured yet. Please contact the owner directly.');
    setNotice('Your WhatsApp enquiry is ready. Send the message in WhatsApp and wait for the host to confirm availability and price.');
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };
  return <section className="booking-section section-pad" id="contact">
    <div className="booking-copy"><span className="eyebrow">LET'S PLAN YOUR GETAWAY</span><h2>Ready for a<br/>relaxing <em>stay?</em></h2><p>Tell us a little about your plans. Your enquiry will open in WhatsApp so you can connect directly with the Dove Cottage host.</p>
      <div className="contact-details">
        <div><MessageCircle/><span><small>WHATSAPP ENQUIRIES</small><b>Chat directly with the host</b></span></div>
        <div><MapPin/><span><small>LOCATION</small><b>Cherai Beach, Kerala</b></span></div>
      </div>
      <p className="contact-caution">The number shown in the WhatsApp link was surfaced in public listing information. The owner must confirm it before the website goes live.</p>
    </div>
    <div className="form-card">
      <div className="form-card-head"><div><span className="eyebrow">BOOKING ENQUIRY</span><h3>Let's get you here.</h3></div><span className="form-icon"><MessageCircle/></span></div>
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          <label>Full name *<input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name" autoComplete="name" required/></label>
          <label>Phone number *<input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 ..." type="tel" autoComplete="tel" required/></label>
          <label className="full-field">Email address <input value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" type="email" autoComplete="email"/></label>
          <label>Check-in<input type="date" min={todayString} value={form.checkIn} onChange={e => {update('checkIn', e.target.value); if (form.checkOut && e.target.value >= form.checkOut) update('checkOut', '');}}/></label>
          <label>Check-out<input type="date" min={minOut} value={form.checkOut} onChange={e => update('checkOut', e.target.value)}/></label>
          <label>Guests<select value={form.guests} onChange={e => update('guests', e.target.value)}>{Array.from({length: 20}, (_,i) => String(i+1)).map(n => <option key={n} value={n}>{n} {n === '1' ? 'Guest' : 'Guests'}</option>)}</select></label>
          <label className="full-field">Your message<textarea rows="3" value={form.message} onChange={e => update('message', e.target.value)} placeholder="Any questions or special requests?"/></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {notice && <p className="form-success" role="status"><CheckCircle2 size={16}/>{notice}</p>}
        <button className="btn btn-dark submit-btn" type="submit">Send enquiry on WhatsApp <ArrowUpRight size={17}/></button>
        <p className="form-disclaimer">Sending an enquiry does not confirm a reservation. The host will confirm room availability, rate and booking details directly.</p>
      </form>
    </div>
  </section>;
}

function Footer() {
  const year = new Date().getFullYear();
  return <footer className="footer"><div className="footer-main">
    <a className="brand footer-brand" href="#home"><span className="brand-mark">d</span><span className="brand-name">DOVE COTTAGE<small>CHERAI · KERALA</small></span></a>
    <p>Discover. Relax. Experience<br/>the beauty of Cherai.</p>
    <WhatsAppLink className="footer-whatsapp"><MessageCircle/> Enquire on WhatsApp <ArrowUpRight size={15}/></WhatsAppLink>
  </div><div className="footer-links"><a href="#story">About</a><a href="#stay">Stay</a><a href="#attractions">Attractions</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a><a href={siteConfig.googleMapsSearch} target="_blank" rel="noreferrer">Directions</a></div>
  <div className="footer-bottom"><span>© {year} Dove Cottage. All rights reserved.</span><span>Cherai Beach–Munambam Road · Kerala, India</span><a href="#home">Back to top ↑</a></div></footer>;
}

function App() {
  const goToBooking = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  return <>
    <Header onBook={goToBooking}/>
    <main><Hero onBook={goToBooking}/><Intro/><Stay/><Attractions/><Itinerary/><Gallery/><Location/><section className="cta-strip"><div><span className="eyebrow eyebrow-light">YOUR CHERAI GETAWAY STARTS HERE</span><h2>Come for the coast.<br/><em>Stay for the feeling.</em></h2></div><button className="btn btn-cream" onClick={goToBooking}>Talk to your host <ArrowRight size={17}/></button></section><BookingForm/></main>
    <Footer/>
    <WhatsAppLink className="floating-whatsapp"><MessageCircle/><span>WhatsApp</span></WhatsAppLink>
  </>;
}

export default App;
