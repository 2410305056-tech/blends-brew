/* ============================================================
   BLEND & BREWS — Premium Luxury Cafe
   Full-featured: Music Playlist, Cart, Map, Premium Images
   ============================================================ */

// ─── Model Images — Foreign female models advertising cafe products ───
const modelImages = {
  // Blonde woman holding coffee cup - luxury ambiance
  hero: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&h=1800&fit=crop&q=92',
  // Woman enjoying cappuccino at cafe table
  editorial: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=1400&h=900&fit=crop&q=92',
  // Elegant woman with latte art
  fashion: 'https://images.unsplash.com/photo-1522012177651-7ecf87e59677?w=1400&h=900&fit=crop&q=92',
  // Woman sipping espresso in luxury cafe
  elegant: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1400&h=1800&fit=crop&q=92',
  // Woman with pastry and coffee
  beauty: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=1400&h=900&fit=crop&q=92',
  // Woman at cafe counter
  cafe: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=1400&h=900&fit=crop&q=92',
  // Woman in sunlit cafe with coffee
  redhead1: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=1400&h=900&fit=crop&q=92',
  // Woman with coffee to-go cup
  portrait: 'https://images.unsplash.com/photo-1524316130985-67c8dc91fc0d?w=1400&h=900&fit=crop&q=92',
  // Woman reading in cafe
  glam: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1400&h=1800&fit=crop&q=92',
};

const cafeModelImages = {
  // Woman holding latte
  withCoffee1: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1400&h=900&fit=crop&q=90',
  // Woman enjoying cold brew
  withCoffee2: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1400&h=900&fit=crop&q=90',
  // Morning coffee vibes
  morningCoffee: 'https://images.unsplash.com/photo-1524114051012-7baaf0483dca?w=900&h=600&fit=crop&q=90',
  // Cafe window view with model
  cafeWindow: 'https://images.unsplash.com/photo-1554244933-d876deb6b2ff?w=900&h=600&fit=crop&q=90',
  // Elegant drink session
  elegantDrink: 'https://images.unsplash.com/photo-1516007851949-bdf3f39ee48d?w=900&h=600&fit=crop&q=90',
};

const supercarImages = {
  lambo: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&h=800&fit=crop&q=92',
  ferrari: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1600&h=800&fit=crop&q=92',
  porsche: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&h=800&fit=crop&q=92',
  mercedes: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1600&h=800&fit=crop&q=92',
  rolls: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1600&h=800&fit=crop&q=92',
};

const locationImages = {
  garden: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=900&h=560&fit=crop&q=90',
  cityscape: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900&h=560&fit=crop&q=90',
  cafestr: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=900&h=560&fit=crop&q=90',
};

const dishes = {
  espresso: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=450&fit=crop&q=90',
  cappuccino: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=450&fit=crop&q=90',
  latte: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=450&fit=crop&q=90',
  mocha: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600&h=450&fit=crop&q=90',
  coldbrew: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=450&fit=crop&q=90',
  macchiato: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&h=450&fit=crop&q=90',
  sandwich: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&h=450&fit=crop&q=90',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=450&fit=crop&q=90',
  pasta: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&h=450&fit=crop&q=90',
  breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&h=450&fit=crop&q=90',
  wrap: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=450&fit=crop&q=90',
  eclair: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&h=450&fit=crop&q=90',
  cheesecake: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600&h=450&fit=crop&q=90',
  croissant: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&h=450&fit=crop&q=90',
  tiramisu: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=450&fit=crop&q=90',
  brownie: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=450&fit=crop&q=90',
  tart: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&h=450&fit=crop&q=90',
  oj: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=450&fit=crop&q=90',
  icedtea: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=450&fit=crop&q=90',
  hotchoc: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&h=450&fit=crop&q=90',
  smoothie: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=450&fit=crop&q=90',
  lemonade: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=450&fit=crop&q=90',
};

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop&q=90', caption: 'Elegant Ambiance' },
  { src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&h=600&fit=crop&q=90', caption: 'Artisan Coffee Craft' },
  { src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&h=600&fit=crop&q=90', caption: 'Sophisticated Interiors' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop&q=90', caption: 'Gourmet Presentation' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&q=90', caption: 'Premium Dining' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&q=90', caption: 'Coffee Excellence' },
];


// ════════════════════════════════════════════════════════════
//  MUSIC PLAYER — Big icon at top-right, 4-song playlist
// ════════════════════════════════════════════════════════════
const playlist = [
  { id: 'lGO21pNVLK8', title: 'Cafe Vibes' },
  { id: 'BJM-Gs0taqA', title: 'Lounge Mix' },
  { id: 'UdyT0PIfGFQ', title: 'Chill Groove' },
  { id: '1qDIIrnnyCU', title: 'Smooth Jazz' },
];
let currentTrack = 0;
let musicPlaying = false;
let musicLoaded = false;

function getMusicPlayer() {
  return `
    <div class="music-player-top" id="musicPlayerTop">
      <div style="position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;overflow:hidden;pointer-events:none;">
        <iframe id="musicIframe" width="1" height="1" src="" frameborder="0" allow="autoplay; encrypted-media"></iframe>
      </div>
      <button class="music-fab" id="musicFab" onclick="toggleMusicPanel()">
        <div class="music-fab-ripple"></div>
        <div class="music-fab-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
        </div>
        <div class="music-fab-pulse"></div>
      </button>
      <div class="music-dropdown" id="musicDropdown">
        <div class="music-dd-header">
          <div class="music-dd-vinyl" id="ddVinyl">
            <div class="dd-vinyl-disc"><div class="dd-vinyl-center">B&B</div></div>
          </div>
          <div class="music-dd-info">
            <div class="music-dd-brand">BLEND & BREWS</div>
            <div class="music-dd-track" id="ddTrackName">${playlist[0].title}</div>
            <div class="music-dd-bars" id="ddBars">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
        </div>
        <div class="music-dd-controls">
          <button class="music-ctrl" onclick="prevTrack()"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg></button>
          <button class="music-ctrl music-ctrl-play" id="ddPlayBtn" onclick="togglePlay()">
            <svg id="ddPlayIcon" viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            <svg id="ddPauseIcon" viewBox="0 0 24 24" width="26" height="26" fill="currentColor" style="display:none"><rect x="5" y="3" width="4" height="18"/><rect x="15" y="3" width="4" height="18"/></svg>
          </button>
          <button class="music-ctrl" onclick="nextTrack()"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg></button>
        </div>
        <div class="music-dd-playlist">
          ${playlist.map((t, i) => `
            <div class="music-dd-song ${i === 0 ? 'active' : ''}" id="song${i}" onclick="playSong(${i})">
              <span class="song-num">${i + 1}</span>
              <span class="song-name">${t.title}</span>
              <span class="song-eq"><span></span><span></span><span></span></span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function toggleMusicPanel() {
  document.getElementById('musicDropdown').classList.toggle('open');
  document.getElementById('musicFab').classList.toggle('active');
}

function playSong(index) {
  currentTrack = index;
  const iframe = document.getElementById('musicIframe');
  iframe.src = 'https://www.youtube.com/embed/' + playlist[index].id + '?autoplay=1&loop=1&playlist=' + playlist[index].id;
  musicLoaded = true;
  musicPlaying = true;
  updatePlayerUI();
}

function togglePlay() {
  const iframe = document.getElementById('musicIframe');
  if (!musicLoaded) {
    playSong(currentTrack);
  } else if (musicPlaying) {
    iframe.src = '';
    musicLoaded = false;
    musicPlaying = false;
    updatePlayerUI();
  } else {
    playSong(currentTrack);
  }
}

function nextTrack() { playSong((currentTrack + 1) % playlist.length); }
function prevTrack() { playSong((currentTrack - 1 + playlist.length) % playlist.length); }

function updatePlayerUI() {
  document.getElementById('ddPlayIcon').style.display = musicPlaying ? 'none' : 'block';
  document.getElementById('ddPauseIcon').style.display = musicPlaying ? 'block' : 'none';
  document.getElementById('ddTrackName').textContent = playlist[currentTrack].title;
  const vinyl = document.getElementById('ddVinyl');
  const bars = document.getElementById('ddBars');
  if (musicPlaying) { vinyl.classList.add('spinning'); bars.classList.add('playing'); }
  else { vinyl.classList.remove('spinning'); bars.classList.remove('playing'); }
  playlist.forEach((_, i) => {
    const el = document.getElementById('song' + i);
    if (el) { el.classList.toggle('active', i === currentTrack && musicPlaying); }
  });
}


// ════════════════════════════════════════════════════════════
//  CART SYSTEM
// ════════════════════════════════════════════════════════════
let cart = [];

function addToCart(name, price, img) {
  const existing = cart.find(i => i.name === name);
  if (existing) { existing.qty++; } else { cart.push({ name, price, qty: 1, img }); }
  updateCartBadge();
  showCartNotif(name);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartBadge();
  renderCartPanel();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartBadge();
  renderCartPanel();
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  if (badge) { badge.textContent = total; badge.style.display = total > 0 ? 'flex' : 'none'; }
}

function showCartNotif(name) {
  const n = document.createElement('div');
  n.className = 'cart-notif';
  n.innerHTML = '✓ ' + name + ' added to cart';
  document.body.appendChild(n);
  setTimeout(() => n.classList.add('show'), 10);
  setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 400); }, 2000);
}

function toggleCart() {
  const panel = document.getElementById('cartPanel');
  panel.classList.toggle('open');
  renderCartPanel();
}

function renderCartPanel() {
  const body = document.getElementById('cartBody');
  if (!body) return;
  if (cart.length === 0) {
    body.innerHTML = '<div class="cart-empty"><div style="font-size:48px;margin-bottom:16px">🛒</div><p>Your cart is empty</p><p style="font-size:12px;color:var(--warm-grey);margin-top:8px">Browse our menu to add items</p></div>';
    document.getElementById('cartTotal').textContent = '₹0';
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  body.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price}</div>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" onclick="changeQty(${i},-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${i},1)">+</button>
      </div>
      <button class="cart-remove" onclick="removeFromCart(${i})">✕</button>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = '₹' + total;
}

function getCartPanel() {
  return `
    <div class="cart-panel" id="cartPanel">
      <div class="cart-header">
        <h3>Your Order</h3>
        <button class="cart-close" onclick="toggleCart()">✕</button>
      </div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-footer">
        <div class="cart-total-row"><span>Total</span><span id="cartTotal">₹0</span></div>
        <button class="btn btn-gold cart-checkout" onclick="alert('Order placed! We will contact you shortly.')">ORDER NOW</button>
      </div>
    </div>
    <button class="cart-fab" onclick="toggleCart()">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      <span class="cart-badge" id="cartBadge" style="display:none">0</span>
    </button>
  `;
}


// ════════════════════════════════════════════════════════════
//  HOME PAGE
// ════════════════════════════════════════════════════════════
function homePage() {
  return `
    <div class="page">
      <section class="hero">
        <div class="hero-bg">
          <img src="images/hero_bg.png" alt="Blend & Brews" onerror="this.src='https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&h=900&fit=crop&q=90'">
        </div>
        <div class="hero-overlay"></div>
        <div class="hero-particles">${Array(10).fill('<div class="particle"></div>').join('')}</div>
        <div class="hero-content">
          <div class="hero-logo-badge"><img src="images/logo.png" alt="Logo" onerror="this.style.display='none'"></div>
          <h1>BLEND & BREWS</h1>
          <div class="hero-subtitle">Luxury Modern Cafe &bull; Bangalore</div>
          <div class="hero-divider-line"></div>
          <p class="hero-desc">Where sophistication meets comfort. Premium beverages, gourmet cuisine, and refined elegance — crafted for those who appreciate the finer things.</p>
          <p class="hero-tagline">"Experience Coffee Culture Elevated to Luxury"</p>
          <div class="hero-buttons">
            <a href="#menu" class="btn btn-gold">EXPLORE MENU</a>
            <a href="#about" class="btn btn-outline">OUR STORY</a>
            <a href="#contact" class="btn btn-dark">RESERVE A TABLE</a>
          </div>
        </div>
      </section>

      <section class="editorial editorial-dark">
        <div class="editorial-img">
          <img src="${modelImages.hero}" alt="Premium Lifestyle" loading="lazy">
        </div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">The Experience</div>
          <h2>Where Elegance<br>Meets Every Sip</h2>
          <p>Step into a world where luxury is in every detail. From our handcrafted beverages to our stunning interiors, Blend & Brews is designed for those who refuse to settle for ordinary.</p>
          <a href="#menu" class="btn btn-gold">DISCOVER THE MENU</a>
        </div>
      </section>

      <section class="section-dark">
        <div class="section-inner">
          <div class="features">
            <div class="feature-card"><span class="feature-icon">☕</span><h3 class="feature-title">Premium Coffee</h3><p class="feature-text">Single-origin beans from Ethiopia, Colombia & Brazil, roasted to perfection</p></div>
            <div class="feature-card"><span class="feature-icon">🍰</span><h3 class="feature-title">Gourmet Cuisine</h3><p class="feature-text">Fresh, chef-prepared dishes using locally sourced ingredients daily</p></div>
            <div class="feature-card"><span class="feature-icon">✨</span><h3 class="feature-title">Luxury Ambiance</h3><p class="feature-text">Award-winning designer interiors for comfort and sophistication</p></div>
          </div>
          <p class="features-footer">"Crafted with passion. Served with excellence."</p>
        </div>
      </section>

      <section class="editorial editorial-cream reverse">
        <div class="editorial-content">
          <div class="editorial-eyebrow">Morning Ritual</div>
          <h2>Start Your Day<br>With Perfection</h2>
          <p>Our signature blends are crafted for moments that matter. Every cup is an invitation to slow down, savour, and experience coffee the way it was meant to be.</p>
          <a href="#menu" class="btn btn-gold">VIEW COFFEE MENU</a>
        </div>
        <div class="editorial-img">
          <img src="${cafeModelImages.withCoffee1}" alt="Model Enjoying Coffee" loading="lazy">
        </div>
      </section>

      <div class="cinematic-banner">
        <img src="${supercarImages.mercedes}" alt="Mercedes Luxury" loading="lazy">
        <div class="cinematic-overlay"><h3>DRIVE THE LIFESTYLE</h3><p>"Where luxury meets the road"</p></div>
      </div>

      <section class="brand-strip">
        <div class="brand-strip-inner">
          <div class="brand-text">
            <h2>Bold. Beautiful.<br>Unapologetic.</h2>
            <span class="brand-accent">The Art of Premium Living</span>
            <p>Join the community that values quality above all. Every detail at Blend & Brews exists to make your experience extraordinary.</p>
            <a href="#about" class="btn btn-outline">OUR STORY</a>
          </div>
          <div class="brand-image-wrapper">
            <img src="${modelImages.redhead1}" alt="Brand Face" loading="lazy">
            <div class="brand-image-badge">BRAND FACE</div>
          </div>
        </div>
      </section>

      <section class="editorial editorial-dark reverse">
        <div class="editorial-content">
          <div class="editorial-eyebrow">Cafe Culture</div>
          <h2>Indulge in<br>Every Moment</h2>
          <p>From the first aroma to the last sip, our cafe experience is designed to delight and inspire.</p>
          <a href="#gallery" class="btn btn-outline">VIEW GALLERY</a>
        </div>
        <div class="editorial-img">
          <img src="${cafeModelImages.withCoffee2}" alt="Cafe Lifestyle" loading="lazy">
        </div>
      </section>

      <section class="section">
        <h2 class="section-heading">BANGALORE</h2>
        <div class="section-subheading">In the Heart of the Garden City</div>
        <div class="gold-divider"></div>
        <div class="location-photos">
          <div class="location-photo"><img src="${locationImages.garden}" alt="Garden" loading="lazy"><div class="location-photo-caption">Lalbagh Botanical Garden</div></div>
          <div class="location-photo"><img src="${locationImages.cityscape}" alt="City" loading="lazy"><div class="location-photo-caption">City Skyline</div></div>
          <div class="location-photo"><img src="${locationImages.cafestr}" alt="Cafe" loading="lazy"><div class="location-photo-caption">Cafe Culture District</div></div>
        </div>
      </section>

      <section class="parallax-section" style="background-image: url('${modelImages.fashion}')">
        <div class="parallax-content">
          <h2>Visit Us Today</h2>
          <p>"Every cup tells a story. Let us write yours."</p>
          <div style="margin-top:36px"><a href="#contact" class="btn btn-gold">MAKE A RESERVATION</a></div>
        </div>
      </section>
    </div>
  `;
}


// ════════════════════════════════════════════════════════════
//  ABOUT PAGE
// ════════════════════════════════════════════════════════════
function aboutPage() {
  return `
    <div class="page">
      <section class="editorial editorial-dark">
        <div class="editorial-img"><img src="${modelImages.editorial}" alt="About" loading="lazy"></div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">Our Story</div>
          <h2>A Legacy of<br>Premium Coffee</h2>
          <p>Born from a passion for exceptional coffee and world-class hospitality, Blend & Brews is Bangalore's destination for those who demand more from every moment.</p>
        </div>
      </section>

      <section class="section">
        <h2 class="section-heading">About Blend & Brews</h2>
        <div class="section-subheading">Where Passion Becomes Perfection</div>
        <div class="gold-divider"></div>
        <p class="section-text center">We believe every visit should be a memorable experience — a moment of luxury woven into your day.</p>

        <h2 class="section-label">Our Philosophy</h2>
        <div class="about-philosophy">
          <div class="philosophy-item"><strong>Premium Quality</strong><p>Only the finest ethically sourced beans and ingredients</p></div>
          <div class="philosophy-item"><strong>Artistic Excellence</strong><p>Every drink crafted with precision and artistry</p></div>
          <div class="philosophy-item"><strong>Sophisticated Ambiance</strong><p>Designer interiors for relaxation and refinement</p></div>
          <div class="philosophy-item"><strong>Exceptional Service</strong><p>Warm, professional, attentive hospitality always</p></div>
        </div>
      </section>

      <section class="editorial editorial-cream">
        <div class="editorial-img"><img src="${cafeModelImages.elegantDrink}" alt="Model" loading="lazy"></div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">The Blend & Brews Woman</div>
          <h2>Refined Taste,<br>Effortless Style</h2>
          <p>Our cafe is where style meets substance. A curated space for discerning individuals who appreciate the art of a perfectly crafted beverage.</p>
          <a href="#menu" class="btn btn-gold">EXPLORE MENU</a>
        </div>
      </section>

      <div class="cinematic-banner">
        <img src="${supercarImages.rolls}" alt="Rolls Royce" loading="lazy">
        <div class="cinematic-overlay"><h3>DRIVEN BY EXCELLENCE</h3><p>"Quality in every detail"</p></div>
      </div>
    </div>
  `;
}


// ════════════════════════════════════════════════════════════
//  MENU PAGE (with Add to Cart)
// ════════════════════════════════════════════════════════════
function menuPage() {
  const coffees = [
    { name: 'Signature Espresso', desc: 'Double shot, Ethiopian single-origin', price: 180, img: dishes.espresso },
    { name: 'Luxury Cappuccino', desc: 'Silky microfoam & cocoa dust', price: 220, img: dishes.cappuccino },
    { name: 'Caramel Latte', desc: 'House-made caramel drizzle', price: 240, img: dishes.latte },
    { name: 'Belgian Mocha', desc: 'Rich Belgian chocolate + espresso', price: 260, img: dishes.mocha },
    { name: 'Cold Brew Reserve', desc: '18-hour slow-steeped, on ice', price: 210, img: dishes.coldbrew },
    { name: 'Vanilla Macchiato', desc: 'Madagascar vanilla & steamed milk', price: 200, img: dishes.macchiato },
  ];
  const food = [
    { name: 'Artisan Club Sandwich', desc: 'Sourdough, smoked turkey, truffle aioli', price: 350, img: dishes.sandwich },
    { name: 'Caesar Salad Royale', desc: 'Romaine, aged parmesan, anchovy dressing', price: 300, img: dishes.salad },
    { name: 'Truffle Penne Pasta', desc: 'Truffle cream with wild mushrooms', price: 420, img: dishes.pasta },
    { name: 'English Breakfast', desc: 'Eggs, bacon, sourdough, roasted tomatoes', price: 380, img: dishes.breakfast },
    { name: 'Mediterranean Wrap', desc: 'Grilled chicken, hummus, roasted veg', price: 360, img: dishes.wrap },
  ];
  const pastries = [
    { name: 'Chocolate Eclair', desc: 'French choux, Belgian chocolate cream', price: 150, img: dishes.eclair },
    { name: 'NY Cheesecake', desc: 'Classic baked with berry compote', price: 180, img: dishes.cheesecake },
    { name: 'Butter Croissant', desc: '48-hour laminated dough, golden & flaky', price: 120, img: dishes.croissant },
    { name: 'Classic Tiramisu', desc: 'Mascarpone, espresso ladyfingers', price: 200, img: dishes.tiramisu },
    { name: 'Dark Chocolate Brownie', desc: 'Fudgy 72% cacao with sea salt', price: 140, img: dishes.brownie },
    { name: 'Berry Tart', desc: 'Seasonal berries, vanilla custard', price: 170, img: dishes.tart },
  ];
  const drinks = [
    { name: 'Fresh Orange Juice', desc: 'Freshly squeezed, no sugar', price: 120, img: dishes.oj },
    { name: 'Iced Tea Selection', desc: 'Peach, lemon, or classic', price: 140, img: dishes.icedtea },
    { name: 'Hot Chocolate Luxe', desc: 'Valrhona chocolate & cream', price: 180, img: dishes.hotchoc },
    { name: 'Tropical Smoothie', desc: 'Mango, passionfruit, banana', price: 160, img: dishes.smoothie },
    { name: 'Fresh Lemonade', desc: 'House-made with mint & honey', price: 100, img: dishes.lemonade },
  ];

  function renderItems(items) {
    return items.map(i => `
      <div class="menu-item">
        <div class="menu-item-image"><img src="${i.img}" alt="${i.name}" loading="lazy"></div>
        <div class="menu-item-content">
          <div class="menu-item-name">${i.name}</div>
          <div class="menu-item-desc">${i.desc}</div>
          <div class="menu-item-bottom">
            <div class="menu-item-price">₹${i.price}</div>
            <button class="add-to-cart-btn" onclick="addToCart('${i.name.replace(/'/g, "\\'")}', ${i.price}, '${i.img}')">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c-.37-.22-.78-.34-1.21-.34H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25z"/></svg>
              ADD
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  return `
    <div class="page">
      <section class="editorial editorial-cream">
        <div class="editorial-img"><img src="${modelImages.beauty}" alt="Menu" loading="lazy"></div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">Our Menu</div>
          <h2>Carefully Curated<br>for Perfection</h2>
          <p>From single-origin coffees to chef-crafted gourmet dishes, every item is made with the finest ingredients.</p>
        </div>
      </section>

      <section class="section">
        <h2 class="section-heading">The Menu</h2>
        <div class="section-subheading">Premium Selection &bull; Order Online</div>
        <div class="gold-divider"></div>

        <div class="menu-category">
          <div class="menu-category-title"><span class="menu-category-icon">☕</span> Coffee Selections</div>
          <div class="menu-grid">${renderItems(coffees)}</div>
        </div>
        <div class="menu-category">
          <div class="menu-category-title"><span class="menu-category-icon">🍽️</span> Food & Cuisine</div>
          <div class="menu-grid">${renderItems(food)}</div>
        </div>
        <div class="menu-category">
          <div class="menu-category-title"><span class="menu-category-icon">🍰</span> Pastries & Desserts</div>
          <div class="menu-grid">${renderItems(pastries)}</div>
        </div>
        <div class="menu-category">
          <div class="menu-category-title"><span class="menu-category-icon">🥤</span> Fresh Beverages</div>
          <div class="menu-grid">${renderItems(drinks)}</div>
        </div>

        <div class="menu-note">All prices in INR · Custom orders & dietary accommodations available · <a href="#" onclick="toggleCart();return false" style="color:var(--gold)">View Cart 🛒</a></div>
      </section>

      <section class="editorial editorial-dark reverse">
        <div class="editorial-content">
          <div class="editorial-eyebrow">Signature Blends</div>
          <h2>Crafted for<br>Connoisseurs</h2>
          <p>Our baristas are artists. Each beverage is a masterpiece — taste the difference quality makes.</p>
          <a href="#contact" class="btn btn-gold">RESERVE A TABLE</a>
        </div>
        <div class="editorial-img"><img src="${cafeModelImages.cafeWindow}" alt="Model" loading="lazy"></div>
      </section>

      <div class="cinematic-banner">
        <img src="${supercarImages.ferrari}" alt="Ferrari" loading="lazy">
        <div class="cinematic-overlay"><h3>FUEL YOUR PASSION</h3><p>"Speed meets espresso"</p></div>
      </div>
    </div>
  `;
}


// ════════════════════════════════════════════════════════════
//  GALLERY PAGE
// ════════════════════════════════════════════════════════════
function galleryPage() {
  return `
    <div class="page">
      <section class="editorial editorial-dark">
        <div class="editorial-img"><img src="${modelImages.elegant}" alt="Gallery" loading="lazy"></div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">Gallery</div>
          <h2>A Visual<br>Journey</h2>
          <p>Step into the world of Blend & Brews through our curated gallery.</p>
        </div>
      </section>

      <section class="section">
        <h2 class="section-heading">Gallery</h2>
        <div class="section-subheading">Captured Moments</div>
        <div class="gold-divider"></div>
        <div class="gallery-grid">
          ${galleryImages.map(img => `
            <div class="gallery-item">
              <img src="${img.src}" alt="${img.caption}" loading="lazy">
              <div class="gallery-caption">${img.caption}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="editorial editorial-cream reverse">
        <div class="editorial-content">
          <div class="editorial-eyebrow">The Experience</div>
          <h2>Every Visit,<br>A Memory</h2>
          <p>Our spaces are designed not just for coffee, but for connection.</p>
          <a href="#contact" class="btn btn-gold">PLAN YOUR VISIT</a>
        </div>
        <div class="editorial-img"><img src="${cafeModelImages.morningCoffee}" alt="Model" loading="lazy"></div>
      </section>

      <div class="cinematic-banner">
        <img src="${supercarImages.porsche}" alt="Porsche" loading="lazy">
        <div class="cinematic-overlay"><h3>LUXURY IN MOTION</h3><p>"Beauty refined, power defined"</p></div>
      </div>
    </div>
  `;
}


// ════════════════════════════════════════════════════════════
//  LOCATION PAGE (with Google Map)
// ════════════════════════════════════════════════════════════
function locationPage() {
  return `
    <div class="page">
      <section class="editorial editorial-charcoal">
        <div class="editorial-img"><img src="${modelImages.cafe}" alt="Visit Us" loading="lazy"></div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">Visit Us</div>
          <h2>Your Premium<br>Escape Awaits</h2>
          <p>Nestled in Bangalore's finest district, Blend & Brews is your luxury sanctuary in the Garden City.</p>
        </div>
      </section>

      <section class="section">
        <h2 class="section-heading">Visit Us</h2>
        <div class="section-subheading">Location & Directions</div>
        <div class="gold-divider"></div>

        <!-- Google Maps Embed -->
        <div class="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296526!2d77.49085452890824!3d12.953847696498498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1709000000000!5m2!1sen!2sin"
            width="100%" height="400" style="border:0; border-radius:12px;"
            allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>

        <div class="location-photos">
          <div class="location-photo"><img src="${locationImages.garden}" alt="Garden" loading="lazy"><div class="location-photo-caption">Lalbagh Garden</div></div>
          <div class="location-photo"><img src="${locationImages.cityscape}" alt="City" loading="lazy"><div class="location-photo-caption">City Skyline</div></div>
          <div class="location-photo"><img src="${locationImages.cafestr}" alt="Cafe" loading="lazy"><div class="location-photo-caption">Cafe District</div></div>
        </div>

        <div class="info-cards">
          <div class="info-card">
            <div class="info-card-title"><span class="icon">📍</span> Location</div>
            <div class="info-row"><span class="label">Address</span><span class="value">Premium Location, Bangalore</span></div>
            <div class="info-row"><span class="label">Parking</span><span class="value">Valet & Self-Parking</span></div>
            <div class="info-row"><span class="label">Accessibility</span><span class="value">Fully Wheelchair Accessible</span></div>
            <div class="info-row"><span class="label">Transport</span><span class="value">Near metro & bus stations</span></div>
          </div>
          <div class="info-card">
            <div class="info-card-title"><span class="icon">🕐</span> Hours</div>
            <div class="info-row"><span class="label">Mon – Fri</span><span class="value">7:00 AM – 10:00 PM</span></div>
            <div class="info-row"><span class="label">Saturday</span><span class="value">8:00 AM – 11:00 PM</span></div>
            <div class="info-row"><span class="label">Sunday</span><span class="value">8:00 AM – 10:00 PM</span></div>
            <div class="info-row"><span class="label">Holidays</span><span class="value">Call for special hours</span></div>
          </div>
          <div class="info-card">
            <div class="info-card-title"><span class="icon">📞</span> Contact</div>
            <div class="info-row"><span class="label">Phone</span><span class="value">+91 9050426493</span></div>
            <div class="info-row"><span class="label">Email</span><span class="value" style="font-size:12px">2410305056@GEETAUNIVERSITY</span></div>
            <div class="info-row"><span class="label">Web</span><span class="value" style="font-size:12px">blendandbrews.in</span></div>
            <div class="info-row"><span class="label">City</span><span class="value">Bangalore, Karnataka</span></div>
          </div>
        </div>

        <h2 class="section-label">Amenities</h2>
        <div class="amenities-list">
          ${['High-Speed WiFi', 'Designer Seating', 'Full Air Conditioning', 'Valet Parking', 'Wheelchair Accessible', 'Private Event Space', 'Premium Restrooms', 'Device Charging', 'Event Catering'].map(a => `
            <div class="amenity-item"><span class="check">✓</span><span>${a}</span></div>
          `).join('')}
        </div>

        <div class="events-section">
          <h2 class="section-label" style="margin-top:0">Host Your Event</h2>
          <p class="section-text">From intimate gatherings to corporate events, our premium spaces ensure every occasion is unforgettable.</p>
          <div class="events-list">
            ${['Business Meetings', 'Private Parties', 'Corporate Events', 'Birthday Celebrations', 'Custom Catering'].map(e => `
              <span class="event-tag">${e}</span>
            `).join('')}
          </div>
          <p class="section-text" style="margin-top:20px">Inquire: <strong style="color:var(--gold)">+91 9050426493</strong></p>
        </div>
      </section>

      <section class="editorial editorial-dark reverse">
        <div class="editorial-content">
          <div class="editorial-eyebrow">Welcome</div>
          <h2>A Destination<br>Worth the Drive</h2>
          <p>Whether you arrive in a supercar or by metro, the experience inside is equally extraordinary.</p>
          <a href="#contact" class="btn btn-gold">BOOK NOW</a>
        </div>
        <div class="editorial-img"><img src="${modelImages.portrait}" alt="Model" loading="lazy"></div>
      </section>

      <div class="cinematic-banner">
        <img src="${supercarImages.lambo}" alt="Lamborghini" loading="lazy">
        <div class="cinematic-overlay"><h3>ARRIVE IN STYLE</h3><p>"Valet parking available"</p></div>
      </div>
    </div>
  `;
}


// ════════════════════════════════════════════════════════════
//  CONTACT PAGE
// ════════════════════════════════════════════════════════════
function contactPage() {
  return `
    <div class="page">
      <section class="editorial editorial-dark reverse">
        <div class="editorial-content">
          <div class="editorial-eyebrow">Contact</div>
          <h2>We'd Love to<br>Hear From You</h2>
          <p>Questions, reservations, or event inquiries — our team is here to make every visit exceptional.</p>
        </div>
        <div class="editorial-img"><img src="${modelImages.glam}" alt="Contact" loading="lazy"></div>
      </section>

      <section class="section">
        <h2 class="section-heading">Contact Us</h2>
        <div class="section-subheading">Connect With Blend & Brews</div>
        <div class="gold-divider"></div>

        <div class="contact-cards">
          <div class="contact-card"><div class="contact-card-icon">📞</div><div class="contact-card-title">PHONE</div><div class="contact-card-info">+91 9050426493<br>Reservations & Inquiries</div></div>
          <div class="contact-card"><div class="contact-card-icon">📧</div><div class="contact-card-title">EMAIL</div><div class="contact-card-info">2410305056@GEETAUNIVERSITY<br>General Inquiries</div></div>
          <div class="contact-card"><div class="contact-card-icon">📍</div><div class="contact-card-title">LOCATION</div><div class="contact-card-info">Premium Location<br>Bangalore, Karnataka</div></div>
        </div>

        <h2 class="section-label" style="text-align:center">Make a Reservation</h2>
        <div class="reservation-form">
          <form id="reservationForm" onsubmit="handleReservation(event)">
            <div class="form-grid">
              <div class="form-group"><label class="form-label" for="name">Full Name *</label><input class="form-input" type="text" id="name" required placeholder="Your name"></div>
              <div class="form-group"><label class="form-label" for="email">Email *</label><input class="form-input" type="email" id="email" required placeholder="your@email.com"></div>
              <div class="form-group"><label class="form-label" for="phone">Phone</label><input class="form-input" type="tel" id="phone" placeholder="+91 XXXXX XXXXX"></div>
              <div class="form-group"><label class="form-label" for="date">Date *</label><input class="form-input" type="date" id="date" required></div>
              <div class="form-group"><label class="form-label" for="time">Time *</label><input class="form-input" type="time" id="time" required></div>
              <div class="form-group"><label class="form-label" for="guests">Guests *</label><input class="form-input" type="number" id="guests" min="1" max="50" required placeholder="2"></div>
              <div class="form-group">
                <label class="form-label" for="occasion">Occasion</label>
                <select class="form-select" id="occasion">
                  <option value="">Select occasion</option>
                  <option>Casual Visit</option><option>Business Meeting</option><option>Birthday Celebration</option>
                  <option>Anniversary</option><option>Corporate Event</option><option>Other</option>
                </select>
              </div>
              <div class="form-group"></div>
              <div class="form-group full"><label class="form-label" for="requests">Special Requests</label><textarea class="form-textarea" id="requests" placeholder="Dietary requirements, seating preferences..."></textarea></div>
            </div>
            <div class="form-submit"><button type="submit" class="btn btn-gold" style="min-width:260px;justify-content:center">CONFIRM RESERVATION</button></div>
          </form>
          <div class="form-success" id="formSuccess">
            <p>✓ Reservation Confirmed!</p>
            <p style="font-weight:400;margin-top:8px;color:var(--warm-grey)">We'll send a confirmation to your email shortly.</p>
          </div>
        </div>

        <div class="closing-message">"We look forward to welcoming you to Blend & Brews.<br>Every visit is a celebration of quality, elegance, and the art of living well."</div>
      </section>

      <section class="editorial editorial-cream">
        <div class="editorial-img"><img src="${cafeModelImages.elegantDrink}" alt="Cafe Lifestyle" loading="lazy"></div>
        <div class="editorial-content">
          <div class="editorial-eyebrow">Join Us</div>
          <h2>Your Table<br>Is Waiting</h2>
          <p>From morning espresso rituals to evening dessert indulgences, every moment at Blend & Brews is crafted to perfection.</p>
          <a href="#menu" class="btn btn-gold">EXPLORE MENU</a>
        </div>
      </section>

      <div class="cinematic-banner">
        <img src="${supercarImages.mercedes}" alt="Mercedes" loading="lazy">
        <div class="cinematic-overlay"><h3>ARRIVE IN LUXURY</h3><p>"The ultimate destination"</p></div>
      </div>
    </div>
  `;
}


// ─── Form Handler ───
function handleReservation(e) {
  e.preventDefault();
  document.getElementById('reservationForm').style.display = 'none';
  const s = document.getElementById('formSuccess');
  s.classList.add('show');
  s.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ─── Router ───
const routes = { home: homePage, about: aboutPage, menu: menuPage, gallery: galleryPage, location: locationPage, contact: contactPage };

function getPage() { return window.location.hash.replace('#', '') || 'home'; }

function render() {
  const page = getPage();
  document.getElementById('app').innerHTML = (routes[page] || routes.home)() + getMusicPlayer() + getCartPanel();
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === page));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
  const titles = { home: 'Blend & Brews | Luxury Cafe', about: 'About | Blend & Brews', menu: 'Menu | Blend & Brews', gallery: 'Gallery | Blend & Brews', location: 'Visit Us | Blend & Brews', contact: 'Contact | Blend & Brews' };
  document.title = titles[page] || titles.home;
  updateCartBadge();
  if (musicPlaying) setTimeout(updatePlayerUI, 100);
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
document.getElementById('hamburger').addEventListener('click', () => { document.getElementById('navLinks').classList.toggle('open'); document.getElementById('hamburger').classList.toggle('open'); });
window.addEventListener('scroll', () => { document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50); });
document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => { document.getElementById('navLinks').classList.remove('open'); document.getElementById('hamburger').classList.remove('open'); }));
