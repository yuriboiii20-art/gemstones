import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Gem,
  Menu,
  Sparkles,
} from 'lucide-react';
import {
  BRACELET_PIECES,
  BRAND_IMAGES,
  FULL_SITEMAP,
  GEMSTONE_STORIES,
  HERO_SLIDES,
  PENDANT_PIECES,
  type GemstoneCategory,
  type JewelryPiece,
} from './data/catalog';
import { SitemapDrawer } from './components/SitemapDrawer';
import { PieceLightbox } from './components/PieceLightbox';

type PendantFilter = 'All' | 'Amethyst' | 'Garnet' | 'Emerald' | 'Topaz';
type BraceletFilter = 'All' | 'Emerald' | 'Ruby' | 'Sapphire & Moonstone' | 'Multi-Gemstone';

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [pendantFilter, setPendantFilter] = useState<PendantFilter>('All');
  const [braceletFilter, setBraceletFilter] = useState<BraceletFilter>('All');
  const [activePiece, setActivePiece] = useState<JewelryPiece | null>(null);
  const [conciergeTab, setConciergeTab] = useState<'booking' | 'order'>('booking');
  const [conciergeNote, setConciergeNote] = useState('');
  const [conciergeSubmitted, setConciergeSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const filteredPendants = useMemo(() => {
    if (pendantFilter === 'All') return PENDANT_PIECES;
    if (pendantFilter === 'Emerald') {
      return PENDANT_PIECES.filter(
        (p) => p.gemstone === 'Emerald' || p.chapter.includes('Emerald')
      );
    }
    if (pendantFilter === 'Garnet' || pendantFilter === 'Topaz') {
      return PENDANT_PIECES.filter((p) => p.chapter.includes(pendantFilter));
    }
    return PENDANT_PIECES.filter((p) => p.gemstone === pendantFilter);
  }, [pendantFilter]);

  const filteredBracelets = useMemo(() => {
    if (braceletFilter === 'All') return BRACELET_PIECES;
    return BRACELET_PIECES.filter((b) => b.chapter === braceletFilter);
  }, [braceletFilter]);

  const handleInquireFromLightbox = (piece: JewelryPiece) => {
    setActivePiece(null);
    setConciergeTab('order');
    setConciergeNote(`Inquiry regarding: ${piece.title} (${piece.gemstonesLabel})`);
    setConciergeSubmitted(false);
    document.getElementById('concierge')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConciergeSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConciergeSubmitted(true);
  };

  const scrollToGemstoneChapter = (name: GemstoneCategory | string) => {
    if (name === 'Amethyst' || name === 'Emerald') {
      setPendantFilter(name as PendantFilter);
    } else {
      setPendantFilter('All');
    }
    if (name === 'Emerald') setBraceletFilter('Emerald');
    else if (name === 'Ruby') setBraceletFilter('Ruby');
    else if (name === 'Sapphire') setBraceletFilter('Sapphire & Moonstone');
    else if (name === 'Other Gemstones') setBraceletFilter('Multi-Gemstone');
    else setBraceletFilter('All');

    document.getElementById('pendants')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div id="top">
      {/* Fixed Editorial Header */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="header-btn"
            aria-label="Open Maison sitemap menu"
          >
            <Menu size={18} />
            <span>Menu</span>
          </button>

          <a href="#top" className="brand-wordmark" aria-label="The One Gemstones & Jewelry Home">
            <span className="brand-wordmark-main">THE ONE</span>
            <span className="brand-wordmark-sub">Gemstones &amp; Jewelry</span>
          </a>

          <nav className="header-nav-links" aria-label="Home exhibition sections">
            <a href="#pendants" className="header-btn">
              Pendants
            </a>
            <a href="#bracelets" className="header-btn">
              Bracelets
            </a>
            <a href="#gemstones" className="header-btn">
              Gemstones
            </a>
            <a href="#concierge" className="header-btn" style={{ color: 'var(--gold-light)' }}>
              Concierge
            </a>
          </nav>

          {/* Mobile quick action */}
          <a
            href="#concierge"
            className="header-btn"
            style={{ display: 'inline-flex' }}
            aria-label="Jump to Private Concierge"
          >
            <span className="sr-only-mobile" style={{ display: 'none' }}>
              Inquire
            </span>
          </a>
        </div>
      </header>

      {/* Photographic Hero (Replaces Video with Curated Pictures) */}
      <section className="hero-section" aria-label="High Jewelry Exhibition Hero">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`hero-slide ${idx === heroIndex ? 'active' : ''}`}
            aria-hidden={idx !== heroIndex}
          >
            <img src={slide.image} alt={slide.title} />
          </div>
        ))}
        <div className="hero-scrim" />

        <div className="container hero-content">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">{currentHero.eyebrow}</span>
              <h1 className="hero-title">{currentHero.title}</h1>
              <p className="hero-subtitle">{currentHero.subtitle}</p>

              <div className="hero-actions">
                <a href="#pendants" className="btn-luxury">
                  Explore The Exhibition <ArrowDown size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="btn-ghost"
                >
                  <Compass size={14} /> Full Sitemap
                </button>
              </div>
            </div>

            <div className="hero-controls">
              <span
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-light)',
                }}
              >
                0{heroIndex + 1} / 0{HERO_SLIDES.length} — {currentHero.chapter}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() =>
                    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous hero photograph"
                  style={{
                    width: '34px',
                    height: '34px',
                    border: '1px solid var(--hairline)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="hero-thumbs">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      className={`hero-thumb-btn ${idx === heroIndex ? 'active' : ''}`}
                      aria-label={`View ${slide.title}`}
                    >
                      <img src={slide.image} alt={slide.title} />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next hero photograph"
                  style={{
                    width: '34px',
                    height: '34px',
                    border: '1px solid var(--hairline)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT I: About Us — Our Story & Craftsmanship (Crest + Filigree & Enamel Diptych) */}
      <section id="about" className="editorial-section">
        <div className="container">
          <div className="story-grid">
            <div className="crest-frame">
              <img
                src={BRAND_IMAGES.crest}
                alt="The One Gemstones & Jewelry Cosmic Star Sapphire Crest"
              />
            </div>

            <div>
              <span className="eyebrow">ACT I — OUR STORY &amp; CRAFTSMANSHIP</span>
              <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
                A Voyage Through <em>Deep Time</em> &amp; Mineral Light
              </h2>
              <p className="section-lead" style={{ marginTop: '1.25rem' }}>
                Forged over millennia beneath the Earth’s crust and unveiled in luminous architectural
                settings, The One Gemstones &amp; Jewelry celebrates rare natural stones—from velvety
                cabochon rubies and royal amethysts to verdant Colombian emeralds and celadon moonstones.
              </p>
              <p className="section-lead" style={{ marginTop: '0.9rem' }}>
                Every creation balances ancestral filigree and hand-enameling with contemporary poise.
                While our full <em>Our Story</em> and <em>Our Craftsmanship</em> chronicles are being
                archived, this exhibition presents our signature Pendants and Bracelets in full detail.
              </p>

              <div className="stats-row">
                <div>
                  <div className="stat-num">43</div>
                  <div className="stat-label">Curated Exhibition Plates</div>
                </div>
                <div>
                  <div className="stat-num">100%</div>
                  <div className="stat-label">Natural Gemstones</div>
                </div>
                <div>
                  <div className="stat-num">Bespoke</div>
                  <div className="stat-label">Atelier Setting</div>
                </div>
              </div>
            </div>
          </div>

          {/* Savoir-Faire Diptych: gs3.jpeg & gs4.jpeg */}
          <div className="diptych-grid">
            <article className="diptych-card">
              <div className="diptych-media">
                <img
                  src={BRAND_IMAGES.rubyFiligree}
                  alt="18k Gold Filigree Floral Pendant with Cabochon Ruby"
                  loading="lazy"
                />
              </div>
              <div className="diptych-caption">
                <span className="eyebrow">SAVOIR-FAIRE · PLATE I</span>
                <h3 className="font-serif" style={{ fontSize: '1.7rem', fontWeight: 400, marginTop: '0.35rem' }}>
                  Golden Filigree Blossom
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.4rem' }}>
                  Intricate hand-twisted gold lacework petals cradling a velvet-red cabochon ruby at its heart.
                </p>
              </div>
            </article>

            <article className="diptych-card">
              <div className="diptych-media">
                <img
                  src={BRAND_IMAGES.rubyEnamel}
                  alt="Silver and Rose Enamel Floral Pendant with Cabochon Ruby"
                  loading="lazy"
                />
              </div>
              <div className="diptych-caption">
                <span className="eyebrow">SAVOIR-FAIRE · PLATE II</span>
                <h3 className="font-serif" style={{ fontSize: '1.7rem', fontWeight: 400, marginTop: '0.35rem' }}>
                  Émail Rose Sakura
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.4rem' }}>
                  Translucent blush enamel brushed over fine silver stamens, crowned by a luminous ruby cabochon.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ACT II: Jewellery Collections — Pendants (All 13 Pendants) */}
      <section id="pendants" className="editorial-section" style={{ background: 'var(--bg-charcoal)' }}>
        <div className="container">
          <div className="section-header split">
            <div>
              <span className="eyebrow">ACT II — JEWELLERY COLLECTIONS</span>
              <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
                The <em>Pendants</em> Gallery
              </h2>
            </div>
            <p className="section-lead">
              Thirteen intimate studies in amethyst, garnet, emerald, and imperial topaz—sculpted to
              rest near the heart. Select any plate to inspect stone provenance and metalwork.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter pendants by gemstone">
            {(['All', 'Amethyst', 'Garnet', 'Emerald', 'Topaz'] as PendantFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={pendantFilter === tab}
                onClick={() => setPendantFilter(tab)}
                className={`filter-pill ${pendantFilter === tab ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="jewelry-grid">
            {filteredPendants.map((piece) => (
              <button
                key={piece.id}
                type="button"
                className="piece-card"
                onClick={() => setActivePiece(piece)}
              >
                <div className="piece-media">
                  <img src={piece.image} alt={piece.title} loading="lazy" />
                  <span className="piece-badge">{piece.chapter}</span>
                </div>
                <div className="piece-body">
                  <h3 className="piece-title">{piece.title}</h3>
                  <p className="piece-meta">{piece.gemstonesLabel}</p>
                  <div className="piece-footer">
                    <span>{piece.subtitle}</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACT III: Jewellery Collections — Bracelets (All 26 Bracelets) */}
      <section id="bracelets" className="editorial-section">
        <div className="container">
          <div className="section-header split">
            <div>
              <span className="eyebrow">ACT III — ARTICULATED RIVIÈRES</span>
              <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
                The <em>Bracelets</em> Archive
              </h2>
            </div>
            <p className="section-lead">
              Twenty-six luminous wristlets uniting adularescent moonstones, royal sapphires,
              vivid emeralds, rubies, and multi-gemstone mosaics.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter bracelets by gemstone">
            {(
              ['All', 'Emerald', 'Ruby', 'Sapphire & Moonstone', 'Multi-Gemstone'] as BraceletFilter[]
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={braceletFilter === tab}
                onClick={() => setBraceletFilter(tab)}
                className={`filter-pill ${braceletFilter === tab ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="jewelry-grid four-col">
            {filteredBracelets.map((piece) => (
              <button
                key={piece.id}
                type="button"
                className="piece-card"
                onClick={() => setActivePiece(piece)}
              >
                <div className="piece-media">
                  <img src={piece.image} alt={piece.title} loading="lazy" />
                  <span className="piece-badge">{piece.chapter}</span>
                </div>
                <div className="piece-body">
                  <h3 className="piece-title">{piece.title}</h3>
                  <p className="piece-meta">{piece.gemstonesLabel}</p>
                  <div className="piece-footer">
                    <span>{piece.subtitle}</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACT IV: Shop by Gemstones */}
      <section id="gemstones" className="editorial-section" style={{ background: 'var(--bg-charcoal)' }}>
        <div className="container">
          <div className="section-header split">
            <div>
              <span className="eyebrow">ACT IV — SHOP BY GEMSTONES</span>
              <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
                Five <em>Mineral</em> Elements
              </h2>
            </div>
            <p className="section-lead">
              Filter our live home-page galleries by gemstone family, or explore our upcoming
              dedicated gemstone archive pages.
            </p>
          </div>

          <div className="gemstone-grid">
            {GEMSTONE_STORIES.map((gem) => (
              <article key={gem.name} className="gem-card">
                <div className="gem-card-img">
                  <img src={gem.image} alt={gem.name} loading="lazy" />
                </div>
                <div className="gem-card-info">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: gem.color,
                        display: 'inline-block',
                      }}
                    />
                    <span className="eyebrow" style={{ fontSize: '0.6rem' }}>
                      {gem.epithet}
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.65rem', fontWeight: 400 }}>
                    {gem.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {gem.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToGemstoneChapter(gem.name)}
                    style={{
                      marginTop: 'auto',
                      paddingTop: '0.75rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.65rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-light)',
                    }}
                  >
                    Filter Exhibition <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACT V: Maison Chapters (Mentioned in Sitemap, Not Accessible as Separate Pages) */}
      <section className="editorial-section">
        <div className="container">
          <div className="section-header split">
            <div>
              <span className="eyebrow">ACT V — MAISON CHAPTERS &amp; CURATIONS</span>
              <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
                Upcoming <em>Collections</em> &amp; Editions
              </h2>
            </div>
            <p className="section-lead">
              In addition to Pendants and Bracelets, our full Maison architecture encompasses
              Rings, Earrings, Necklaces, Bespoke Commissions, and Gift Collections—currently in
              private curation.
            </p>
          </div>

          <div className="archive-pills">
            {[
              {
                tag: 'Shop · In Curation',
                title: 'All Products · New Arrivals · Best Sellers',
                desc: 'Complete seasonal catalog and collector favorites.',
              },
              {
                tag: 'Jewellery Collections · In Curation',
                title: 'Rings · Earrings · Necklaces',
                desc: 'Solitaire rings, chandelier drops, and high-collar suites.',
              },
              {
                tag: 'Bespoke Atelier · In Curation',
                title: 'Customised Jewellery',
                desc: 'One-of-one gemstone sourcing and custom architectural settings.',
              },
              {
                tag: 'Gift Collections · In Curation',
                title: 'Birthday · Anniversary · Special Occasions',
                desc: 'Heirloom keepsakes presented in signature Maison coffrets.',
              },
              {
                tag: 'Editorial & Voices · In Curation',
                title: 'Gallery · Testimonials · Gemstone Guide',
                desc: 'Client stories, care rituals, and gemological essays.',
              },
            ].map((item) => (
              <a
                key={item.title}
                href="#/"
                onClick={(e) => e.preventDefault()}
                className="archive-card"
                style={{ textAlign: 'left' }}
              >
                <span className="archive-tag">{item.tag}</span>
                <h3 className="font-serif" style={{ fontSize: '1.45rem', fontWeight: 400 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ACT VI: Private Concierge — Contact Us, Booking Form & Order Form */}
      <section id="concierge" className="editorial-section" style={{ background: 'var(--bg-charcoal)' }}>
        <div className="container">
          <div className="concierge-box">
            <div>
              <span className="eyebrow">ACT VI — PRIVATE CONCIERGE</span>
              <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
                <em>Bespoke</em> Orders &amp; Private Viewings
              </h2>
              <p className="section-lead" style={{ marginTop: '1rem' }}>
                Reserve a private salon appointment or submit a custom Order &amp; Booking inquiry
                directly from our Home Exhibition.
              </p>

              <div
                style={{
                  marginTop: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                  <Gem size={16} style={{ color: 'var(--gold)' }} />
                  <span>Certified Natural Gemstones &amp; Hallmarked Metals</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                  <Sparkles size={16} style={{ color: 'var(--gold)' }} />
                  <span>Complimentary Jewellery Care &amp; Sizing Consultation</span>
                </div>
              </div>
            </div>

            <div>
              <div className="filter-bar" style={{ marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    setConciergeTab('booking');
                    setConciergeSubmitted(false);
                  }}
                  className={`filter-pill ${conciergeTab === 'booking' ? 'active' : ''}`}
                >
                  Booking Form
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConciergeTab('order');
                    setConciergeSubmitted(false);
                  }}
                  className={`filter-pill ${conciergeTab === 'order' ? 'active' : ''}`}
                >
                  Order Form
                </button>
              </div>

              {conciergeSubmitted ? (
                <div
                  style={{
                    border: '1px solid var(--gold)',
                    padding: '2rem',
                    background: 'rgba(6, 6, 8, 0.6)',
                  }}
                >
                  <span className="eyebrow">INQUIRY RECEIVED</span>
                  <h3 className="font-serif" style={{ fontSize: '1.8rem', marginTop: '0.5rem' }}>
                    Thank You — Our Concierge Will Respond Shortly
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.75rem' }}>
                    Your {conciergeTab === 'booking' ? 'private viewing request' : 'bespoke order inquiry'} has been noted for our Maison specialists.
                  </p>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ marginTop: '1.25rem' }}
                    onClick={() => setConciergeSubmitted(false)}
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConciergeSubmit} className="form-grid">
                  <div className="form-grid two-col">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      className="luxury-input"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      className="luxury-input"
                    />
                  </div>
                  <div className="form-grid two-col">
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp"
                      className="luxury-input"
                    />
                    <select className="luxury-select" defaultValue="Pendants">
                      <option value="Pendants">Collection: Pendants</option>
                      <option value="Bracelets">Collection: Bracelets</option>
                      <option value="Customised">Customised Jewellery</option>
                      <option value="Gift">Gift Collection</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    value={conciergeNote}
                    onChange={(e) => setConciergeNote(e.target.value)}
                    placeholder={
                      conciergeTab === 'booking'
                        ? 'Preferred date, time, and pieces you wish to view...'
                        : 'Specify piece name, gemstone preference, or bespoke sizing...'
                    }
                    className="luxury-textarea"
                  />
                  <div>
                    <button type="submit" className="btn-luxury">
                      {conciergeTab === 'booking' ? 'Request Private Viewing' : 'Submit Order Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer with Complete Proposed Sitemap */}
      <footer className="site-footer">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              paddingBottom: '2.5rem',
              marginBottom: '2.5rem',
              borderBottom: '1px solid var(--hairline)',
            }}
          >
            <div>
              <span className="brand-wordmark-main" style={{ fontSize: '1.45rem' }}>
                THE ONE
              </span>
              <p
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginTop: '0.3rem',
                }}
              >
                Gemstones &amp; Jewelry
              </p>
            </div>
          </div>

          <div className="sitemap-grid">
            {FULL_SITEMAP.map((section) => (
              <div key={section.title}>
                <h3 className="sitemap-col-title">{section.title}</h3>
                <ul className="sitemap-list">
                  {section.items.map((item) =>
                    item.accessible ? (
                      <li key={item.label}>
                        <a
                          href={item.anchor || '#top'}
                          className="sitemap-link"
                          style={{ color: 'var(--gold-light)' }}
                        >
                          {item.label}
                        </a>
                      </li>
                    ) : (
                      <li key={item.label}>
                        <a
                          href="#/"
                          onClick={(e) => e.preventDefault()}
                          className="sitemap-link"
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '3.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--hairline)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1rem',
              fontSize: '0.72rem',
              color: 'var(--text-subtle)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <span>© {new Date().getFullYear()} The One Gemstones &amp; Jewelry</span>
            <span>Home Page Exhibition · All 43 Curated Plates</span>
          </div>
        </div>
      </footer>

      {/* Sitemap Overlay Drawer */}
      <SitemapDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {/* Editorial Piece Lightbox */}
      <PieceLightbox
        piece={activePiece}
        onClose={() => setActivePiece(null)}
        onInquire={handleInquireFromLightbox}
      />
    </div>
  );
}

export default App;
