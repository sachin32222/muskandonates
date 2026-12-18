import React, { useEffect, useState } from 'react';

const image = (name) => `/images/${name}.jpg`;
const Arrow = ({ right = false }) => <span aria-hidden="true" className={`arrow ${right ? 'right' : ''}`}>{right ? '→' : '←'}</span>;
const gallery = [
  { title: 'City in motion', time: '2.1s', image: 'city' },
  { title: 'Desert light', time: '2.8s', image: 'dune' },
  { title: 'Concrete study', time: '1.9s', image: 'concrete' },
  { title: 'Alpine fog', time: '3.1s', image: 'fog' },
  { title: 'Warm still life', time: '2.4s', image: 'still' },
  { title: 'Slow tide', time: '2.6s', image: 'tide' },
];
const tools = [
  { name: 'Moodboards', desc: 'Collect references and let the model learn your taste.', image: 'leaf' },
  { name: 'Brand kits', desc: 'Lock palette, type and tone across every output.', image: 'bottle' },
  { name: 'Motion', desc: 'Turn any still into a loop, a spin or a transition.', image: 'glow' },
  { name: 'Upscale', desc: 'Take a draft to print resolution without artifacts.', image: 'stairs' },
  { name: 'Review', desc: 'Share boards, gather notes and approve in place.', image: 'window' },
];
const useCases = [
  { label: 'Concept.', title: 'Twenty directions before lunch', text: 'Explore wide, compare side by side and keep the two that feel right.', images: ['vase', 'forms'] },
  { label: 'Motion.', title: 'Stills that start to move', text: 'Turn any frame into a loop, a spin or a transition in the same canvas.', images: ['swirl-light', 'light-trails'] },
  { label: 'Brand.', title: 'Always on your palette', text: 'Every output keeps your colors, type and tone for everyone on the team.', images: ['bottles', 'bottle'], badge: 'Brand kit locked' },
];
const quotes = [
  { text: 'We used to brief three agencies for a campaign. Now two of us explore forty directions on Monday and present on Tuesday.', name: 'Mara Lindqvist', role: 'Creative lead, Northfield' },
  { text: 'Staying loose early and locking in detail later is the closest any tool has come to how we already sketch.', name: 'Tomás Reyes', role: 'Art director, Lumen Supply' },
  { text: 'The brand kit keeps every output on palette, so review is about ideas instead of corrections.', name: 'Hana Okafor', role: 'Design manager, Field and Form' },
];
const questions = [
  ['Who owns the images I make?', 'You do. Everything you generate is yours to use commercially, and private work is never used to train the model.'],
  ['What was the model trained on?', 'Licensed photography, illustration and 3D, plus work from artists who are paid for every image they contribute.'],
  ['Can it follow our brand?', 'Add a palette, typefaces and a few references to a brand kit and every output stays on it, for everyone on the team.'],
  ['Which formats can I export?', 'PNG, JPG and layered PSD for stills, and MP4 or WebM for motion, up to native 4K.'],
  ['Does it work for a whole team?', 'On the Team plan you share boards, leave notes on single frames and approve work without leaving the canvas.'],
  ['Is there a free trial?', 'Starter is free forever, and Studio comes with a fourteen day trial that needs no card.'],
];

function Header({ dark, setDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="nav-wrap" id="top">
    <a className="logo-mark" href="#top" aria-label="Softfocus home"><span className="mark-dot" /><span className="sr-only">Softfocus</span></a>
    <nav className="desktop-nav" aria-label="Main navigation">
      <a href="#model">Model</a><a href="#studio">Studio</a><a href="#pricing">Pricing</a>
    </nav>
    <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
    <a className="nav-cta" href="#start">Try Softfocus <span>↗</span></a>
    {menuOpen && <nav className="mobile-nav"><a onClick={() => setMenuOpen(false)} href="#model">Model</a><a onClick={() => setMenuOpen(false)} href="#studio">Studio</a><a onClick={() => setMenuOpen(false)} href="#pricing">Pricing</a></nav>}
  </header>;
}

function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('softfocus-theme') === 'dark'; } catch { return false; }
  });
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [toolIndex, setToolIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [yearly, setYearly] = useState(true);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [light, setLight] = useState(20);
  const [motion, setMotion] = useState(80);
  const [depth, setDepth] = useState(35);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const slide = (index, count, step = 1) => (index + step + count) % count;

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('softfocus-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  useEffect(() => {
    const timer = window.setInterval(() => setQuoteIndex(index => slide(index, quotes.length)), 7000);
    return () => window.clearInterval(timer);
  }, []);

  const active = gallery[galleryIndex];
  const activeTool = tools[toolIndex];
  const prices = yearly ? ['$19', '$39'] : ['$24', '$49'];
  const quote = quotes[quoteIndex];

  return <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header dark={dark} setDark={setDark} />
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src={image(dark ? 'hero-dark' : 'hero-light')} alt="A designer in a dark jacket surrounded by blurred city lights" />
        <div className="hero-shade" />
        <div className="hero-copy"><h1 id="hero-title">Start soft,<br /><span>end in focus.</span></h1><p>Softfocus is a design model that turns loose direction<br className="wide-only" /> into finished visuals, one frame at a time.</p><a href="#start" className="pill-button hero-button"><span className="button-disc">››</span>Start creating</a></div>
        <a href="#model" className="model-chip" aria-label="Model 4. Soft, then sharp. Directed motion, frame by frame."><span className="chip-tag">Model 4</span><span className="chip-title">Soft, then sharp</span><span className="chip-sub">Directed motion, frame by frame</span></a>
        <div className="hero-wordmark" aria-hidden="true">softfocus</div>
        <a href="#model" className="scroll-cue" aria-label="Scroll to the next section">⌄<br />⌄</a>
      </section>

      <section className="section model-section" id="model">
        <div className="section-kicker"><span>01</span><span>The model</span></div>
        <div className="model-intro"><h2>The model</h2><div className="intro-copy"><p>Softfocus is a design model for people who think in drafts. Describe a feeling, steer it in motion.</p><p>Trained on licensed imagery and built for teams that ship visual work every week, from first sketch to final frame.</p></div></div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-image-wrap"><img src={image('ember')} alt="Warm abstract ember-like light" /></div><div className="feature-top"><span>01 / Generate</span><span>↗</span></div><h3>Drafts from a<br />single sentence</h3><p>Describe a feeling and get a spread of first directions in seconds.</p></article>
          <article className="feature-card"><div className="feature-image-wrap"><img src={image('trails')} alt="Motion trails in a landscape" /></div><div className="feature-top"><span>02 / Direct</span><span>↗</span></div><h3>Steer it in<br />motion</h3><p>Drag light, depth and framing until the composition settles.</p></article>
          <article className="feature-card"><div className="feature-image-wrap"><img src={image('trace')} alt="A softly traced abstract composition" /></div><div className="feature-top"><span>03 / Refine</span><span>↗</span></div><h3>Sharpen only<br />what matters</h3><p>Bring any region into focus without losing the rest.</p></article>
          <article className="feature-card"><div className="feature-image-wrap"><img src={image('burst')} alt="A vivid burst of color" /></div><div className="feature-top"><span>04 / Deliver</span><span>↗</span></div><h3>Ready for every<br />channel</h3><p>Export stills, loops and layered files at native 4K.</p></article>
        </div>
        <div className="proof-strip"><div className="proof-stat"><strong>4K</strong><span>Native output on every frame</span></div><div className="proof-stat"><strong>4.9<span className="star">★</span></strong><span>Rated by working designers</span></div><p>From solo studios to in-house teams that ship visual work every week.</p></div>
      </section>

      <section className="gallery-section section" aria-labelledby="gallery-heading">
        <div className="section-kicker"><span>02</span><span>Made with Softfocus</span></div>
        <div className="section-heading-row"><h2 id="gallery-heading">Every style,<br /><em>one model.</em></h2></div>
        <div className="gallery-layout">
          <div className="gallery-main-image"><img key={active.image} src={image(active.image)} alt={`${active.title} visual output`} /><div className="image-grain" /><div className="gallery-float"><span>SOFTFOCUS / MODEL 4</span><span>OUTPUT {String(galleryIndex + 1).padStart(2, '0')}</span></div><div className="gallery-caption"><div><span className="eyebrow">{active.title}</span><h3>{active.title}</h3></div><span className="resolve-time">Resolved in {active.time}</span></div></div>
          <div className="gallery-side"><div className="gallery-count"><span>OUTPUTS</span><span>{galleryIndex + 1} <i>/</i> 6</span></div><div className="gallery-thumbs">{gallery.map((item, i) => <button key={item.title} onClick={() => setGalleryIndex(i)} className={`thumb-row ${i === galleryIndex ? 'selected' : ''}`} aria-label={`${item.title}, output ${i + 1}`} aria-pressed={i === galleryIndex}><img src={image(item.image)} alt="" /><span>{item.title}</span><span className="thumb-time">{item.time}</span></button>)}</div><div className="gallery-controls"><span>Drag to explore</span><div><button aria-label="Previous output" onClick={() => setGalleryIndex(slide(galleryIndex, gallery.length, -1))}><Arrow /></button><button aria-label="Next output" onClick={() => setGalleryIndex(slide(galleryIndex, gallery.length))}><Arrow right /></button></div></div></div>
        </div>
      </section>

      <section className="section process-section" id="how-it-works">
        <div className="section-kicker"><span>03</span><span>How it works</span></div>
        <div className="section-heading-row"><h2>From soft to sharp<br />in <em>three moves.</em></h2></div>
        <div className="process-layout"><div className="steps">
          <article className="step-card"><span className="step-num">01</span><div><h3>Describe</h3><p>Start with a sentence, a reference or a rough sketch. Nothing has to be precise yet.</p></div><span className="step-arrow">↘</span></article>
          <article className="step-card"><span className="step-num">02</span><div><h3>Direct</h3><p>Push light, motion and depth while the image is still soft and easy to change.</p></div><span className="step-arrow">↘</span></article>
          <article className="step-card"><span className="step-num">03</span><div><h3>Resolve</h3><p>Lock the direction and let the model bring every detail into sharp focus.</p></div><span className="step-arrow">↘</span></article>
        </div>
        <div className="demo-card"><div className="demo-visual"><img src={image('ridges')} alt="Layered mountains in blue haze resolving from soft to sharp" style={{ filter: `blur(${Math.max(0, (100 - depth) / 18)}px) brightness(${0.75 + Number(light) / 180})`, transform: `scale(${1 + Number(motion) / 1400})` }} /><div className="demo-vignette" /><span className="demo-label">SOFTFOCUS / LIVE CANVAS</span><span className="demo-quality">Ready in 4K</span></div><div className="demo-controls"><label>Light <input type="range" min="0" max="100" value={light} onChange={e => setLight(e.target.value)} /><output>{light}</output></label><label>Motion <input type="range" min="0" max="100" value={motion} onChange={e => setMotion(e.target.value)} /><output>{motion}</output></label><label>Depth <input type="range" min="0" max="100" value={depth} onChange={e => setDepth(e.target.value)} /><output>{depth}</output></label><div className="demo-footer"><span>FRAME {String((depth % 3) + 1).padStart(2, '0')} <i>/</i> 03</span><span><b>●</b> RESOLVED</span></div></div></div></div>
      </section>

      <section className="section studio-section" id="studio">
        <div className="section-kicker"><span>04</span><span>In the studio</span></div>
        <div className="section-heading-row"><h2>A studio built<br />around the <em>model.</em></h2><p>From loose reference to finished file,<br />all in one shared canvas.</p></div>
        <div className="tools-showcase"><div className="tool-feature-image"><img src={image(activeTool.image)} alt={`${activeTool.name} studio feature`} /><div className="tool-ui-chip"><span className="mini-dot" /> SOFTFOCUS STUDIO <span className="tool-ui-end">•••</span></div><div className="tool-image-title"><span>WORKSPACE / 04</span><h3>{activeTool.name}</h3></div></div><div className="tools-list">{tools.map((t,i)=><button key={t.name} className={`tool-row ${i===toolIndex?'active':''}`} onClick={()=>setToolIndex(i)} aria-pressed={i===toolIndex}><span className="tool-index">0{i+1}</span><span className="tool-row-copy"><b>{t.name}</b><small>{t.desc}</small></span><span className="tool-row-arrow">↗</span></button>)}<div className="tool-pager"><span>Drag</span><button aria-label="Previous tool" onClick={()=>setToolIndex(slide(toolIndex,tools.length,-1))}><Arrow /></button><button aria-label="Next tool" onClick={()=>setToolIndex(slide(toolIndex,tools.length))}><Arrow right /></button></div></div></div>
      </section>

      <section className="section usecases-section" id="use-cases">
        <div className="section-kicker"><span>05</span><span>Use cases</span></div><h2 className="usecases-title">What teams make<br />with <em>Softfocus</em></h2>
        <div className="usecase-grid">{useCases.map((item,i)=><article className={`usecase-card case-${i+1}`} key={item.label}><div className="case-label">{item.label}<span>0{i+1} / 03</span></div><div className="case-images"><img src={image(item.images[0])} alt={`${item.label.replace('.','')} creative output`} /><img src={image(item.images[1])} alt="" />{item.badge && <span className="brand-badge"><span className="mini-dot" />{item.badge}</span>}</div><div className="case-copy"><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
      </section>

      <section className="proof-section" id="proof"><div className="proof-inner"><div className="section-kicker"><span>06</span><span>In good company</span></div><h2>Teams that start soft<br />ship <em>sharper work.</em></h2><div className="quote-wrap"><span className="quote-mark">“</span><blockquote>{quote.text}</blockquote><div className="quote-credit"><span className="avatar">{quote.name.split(' ').map(part=>part[0]).join('')}</span><span><b>{quote.name}</b><small>{quote.role}</small></span><div className="quote-arrows"><button aria-label="Previous quote" onClick={()=>setQuoteIndex(slide(quoteIndex,quotes.length,-1))}><Arrow /></button><button aria-label="Next quote" onClick={()=>setQuoteIndex(slide(quoteIndex,quotes.length))}><Arrow right /></button></div></div></div><div className="metrics"><div><strong>3.2M</strong><span>Frames resolved by Softfocus every week</span></div><div><strong>40k</strong><span>Designers directing it</span></div><div><strong>62%</strong><span>Fewer revision rounds</span></div></div></div></section>

      <section className="section pricing-section" id="pricing"><div className="section-kicker"><span>07</span><span>Pricing</span></div><div className="pricing-heading"><div><h2>Simple plans,<br /><em>sharp results.</em></h2><p>Start free and upgrade when Softfocus becomes part<br className="wide-only" /> of how you work every week.</p></div><div className="billing-toggle" role="group" aria-label="Billing frequency"><button aria-pressed={!yearly} className={!yearly?'chosen':''} onClick={()=>setYearly(false)}>Monthly</button><button aria-pressed={yearly} className={yearly?'chosen':''} onClick={()=>setYearly(true)}>Yearly <span>-20% , save 20%</span></button></div></div>
        <div className="plans-grid"><article className="plan-card"><span className="plan-index">01 / SOLO</span><h3>Starter</h3><p className="plan-blurb">For trying ideas on your own.</p><div className="plan-price"><strong>Free</strong><span>free forever</span></div><ul><li>50 drafts a month</li><li>Exports up to 1080p</li><li>Personal moodboards</li></ul><a href="#start" className="plan-button">Start free <span>↗</span></a></article><article className="plan-card plan-featured"><span className="plan-index">02 / STUDIO</span><h3>Studio</h3><p className="plan-blurb">For designers who ship every week.</p><div className="plan-price"><strong>{prices[0]}</strong><span>per month</span></div><ul><li>Unlimited drafts</li><li>Native 4K exports</li><li>Motion, loops and spins</li><li>One brand kit</li></ul><a href="#start" className="plan-button">Start a free trial <span>↗</span></a><span className="popular-badge">Most popular</span></article><article className="plan-card"><span className="plan-index">03 / TEAM</span><h3>Team</h3><p className="plan-blurb">For teams that share direction.</p><div className="plan-price"><strong>{prices[1]}</strong><span>per seat, per month</span></div><ul><li>Everything in Studio</li><li>Shared boards and review</li><li>Roles and approvals</li><li>Unlimited brand kits</li></ul><a href="mailto:hello@softfocus.example.com" className="plan-button">Talk to us <span>↗</span></a></article></div>
      </section>

      <section className="section faq-section" id="faq"><div className="faq-lead"><div className="section-kicker"><span>08</span><span>Questions</span></div><h2>Questions,<br /><em>answered.</em></h2><p>The short version of what people ask before they make their first draft.</p><div className="faq-contact"><span>Still curious?</span><p>Write to the team and a person will reply within a day.</p><a href="mailto:hello@softfocus.example.com" aria-label="Email the Softfocus team">↗</a></div></div><div className="faq-list">{questions.map(([question,answer],i)=><div className={`faq-item ${faqOpen===i?'open':''}`} key={question}><button id={`faq-button-${i}`} aria-expanded={faqOpen===i} aria-controls={`faq-panel-${i}`} onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{question}</span><span className="faq-plus">{faqOpen===i?'−':'+'}</span></button><div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={faqOpen!==i}><p>{answer}</p></div></div>)}</div></section>

      <section className="closing-section" id="start"><div className="closing-art"><img src={image('shore')} alt="A quiet shoreline in soft atmospheric light" /><div className="closing-art-text">SOFTFOCUS <span>MODEL 04 — READY</span></div></div><div className="closing-copy"><span className="eyebrow">THE NEXT FRAME IS YOURS</span><h2>Bring the next idea<br />into <em>focus.</em></h2><p>Start with a loose sentence today. Your first draft is a few seconds away.</p><div className="closing-actions"><a className="pill-button dark-pill" href="#pricing">Start creating <span>↗</span></a><a className="text-link" href="mailto:hello@softfocus.example.com">Talk to the team <span>↗</span></a></div></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="footer-wordmark" href="#top">softfocus</a><p>Made for people who think in drafts.</p></div><div className="newsletter"><label htmlFor="newsletter">Notes from the studio, once a month.</label>{subscribed?<p className="subscribe-success" role="status">Thanks, the next issue is on its way to you.</p>:<form onSubmit={e=>{e.preventDefault();if(email.trim())setSubscribed(true)}}><input id="newsletter" type="email" required placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} /><button type="submit">Subscribe <span>↗</span></button></form>}</div><div className="footer-links"><div><span>Product</span><a href="#model">Model</a><a href="#studio">Studio</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a></div><div><span>Explore</span><a href="#studio">Tools</a><a href="#use-cases">Use cases</a><a href="#proof">Customers</a><a href="#faq">Questions</a></div><div><span>Company</span><a href="mailto:hello@softfocus.example.com">Contact</a><a href="mailto:press@softfocus.example.com">Press</a><a href="mailto:jobs@softfocus.example.com">Careers</a><a href="#top">Back to top ↑</a></div></div></div><div className="footer-bottom"><span>© 2026 Softfocus. All rights reserved.</span><button className="theme-toggle" onClick={()=>setDark(!dark)} aria-label={`Switch to ${dark?'light':'dark'} theme`} title={`Switch to ${dark?'light':'dark'} theme`}><span>{dark?'☀':'☾'}</span></button></div></footer>
  </div>;
}

export default App;
