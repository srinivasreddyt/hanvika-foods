// ============================================
// Hanvika Foods — page behaviour: menu, product grid, quote list,
// market advisor and enquiry form. Content lives in js/data.js.
// ============================================
(function () {
  const D = window.HANVIKA;
  const $ = (s, el = document) => el.querySelector(s);
  const byId = Object.fromEntries(D.products.map((p) => [p.id, p]));
  const icon = (name) => `<svg class="ic"><use href="#i-${name}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const imgOf = (p) => `assets/products/${p.id}.jpg`;

  // ---------- Quote list (shared by cards, advisor, form chips, tray) ----------
  const quote = new Set(JSON.parse(sessionStorage.getItem('hanvika-quote') || '[]').filter((id) => byId[id]));
  function setQuote(id, on) {
    on ? quote.add(id) : quote.delete(id);
    sessionStorage.setItem('hanvika-quote', JSON.stringify([...quote]));
    syncQuote();
  }
  function syncQuote() {
    document.querySelectorAll('[data-quote]').forEach((el) => {
      const on = quote.has(el.dataset.quote);
      el.classList.toggle('active', on);
      el.setAttribute('aria-pressed', on);
      if (el.classList.contains('add-btn')) el.innerHTML = on ? `${icon('check')} Added to quote` : `${icon('plus')} Add to quote`;
      if (el.classList.contains('chip-sm')) el.innerHTML = on ? `${icon('check')} Added` : `${icon('plus')} Add to quote`;
    });
    $('#productCount').textContent = `(${quote.size} selected)`;
    $('#trayCount').textContent = quote.size;
    $('#quoteTray').hidden = quote.size === 0;
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-quote]');
    if (t) setQuote(t.dataset.quote, !quote.has(t.dataset.quote));
  });
  $('#trayClear').addEventListener('click', () => { quote.clear(); sessionStorage.removeItem('hanvika-quote'); syncQuote(); });

  // ---------- Header / mobile menu ----------
  const header = $('#header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const menuBtn = $('#menuBtn');
  const nav = $('#nav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); document.body.classList.remove('menu-open'); }
  });

  // ---------- Marquee ----------
  const names = D.products.map((p) => `<span>${icon('leaf')}${esc(p.name)}</span>`).join('');
  $('#marquee').innerHTML = names + names;
  $('#statProducts').textContent = D.products.length;

  // ---------- Products ----------
  let activeCat = 'all';
  const tabs = $('#productTabs');
  tabs.innerHTML = D.categories.map((c) => {
    const n = c.id === 'all' ? D.products.length : D.products.filter((p) => p.cat === c.id).length;
    return `<button type="button" role="tab" data-cat="${c.id}" class="${c.id === activeCat ? 'active' : ''}">${esc(c.label)} <b>${n}</b></button>`;
  }).join('');
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    activeCat = b.dataset.cat;
    tabs.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
    renderProducts();
  });
  const catLabel = { fruit: 'Fruit', vegetable: 'Vegetable', dried: 'Dried' };
  function renderProducts() {
    $('#productGrid').innerHTML = D.products
      .filter((p) => activeCat === 'all' || p.cat === activeCat)
      .map((p) => `
        <article class="product">
          <div class="product-img"><img src="${imgOf(p)}" alt="${esc(p.name)}" loading="lazy" /><span class="tag">${catLabel[p.cat]}</span></div>
          <div class="product-body">
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.blurb)}</p>
            <span class="pack">${icon('box')}${esc(p.pack)}</span>
            <button type="button" class="add-btn" data-quote="${p.id}"></button>
          </div>
        </article>`).join('');
    syncQuote();
  }
  renderProducts();

  // ---------- Enquiry form product chips ----------
  $('#formProducts').innerHTML = D.products.map((p) => `<button type="button" class="chip" data-quote="${p.id}">${esc(p.name)}</button>`).join('');

  // ---------- Market advisor ----------
  let market = '';
  let role = '';
  const mk = $('#advisorMarkets');
  mk.innerHTML = Object.keys(D.markets).map((m) => `<button type="button" class="chip" data-market="${esc(m)}">${esc(m)}</button>`).join('');
  mk.addEventListener('click', (e) => {
    const b = e.target.closest('[data-market]');
    if (!b) return;
    market = b.dataset.market;
    $('#advisorCustom').value = '';
    mk.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === b));
  });
  $('#advisorCustom').addEventListener('input', (e) => {
    if (e.target.value.trim()) { market = ''; mk.querySelectorAll('.chip').forEach((c) => c.classList.remove('active')); }
  });
  const rl = $('#advisorRoles');
  rl.innerHTML = D.roles.map((r) => `<button type="button" class="chip" data-role="${esc(r)}">${esc(r)}</button>`).join('');
  rl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-role]');
    if (!b) return;
    role = role === b.dataset.role ? '' : b.dataset.role;
    rl.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.role === role));
  });

  function findMarket(text) {
    const t = text.trim().toLowerCase();
    const alias = { 'uae': 'UAE', 'united arab emirates': 'UAE', 'dubai': 'UAE', 'abu dhabi': 'UAE', 'uk': 'United Kingdom', 'england': 'United Kingdom', 'london': 'United Kingdom', 'holland': 'Netherlands', 'rotterdam': 'Netherlands', 'us': 'USA', 'united states': 'USA', 'america': 'USA', 'ksa': 'Saudi Arabia', 'riyadh': 'Saudi Arabia', 'jeddah': 'Saudi Arabia', 'doha': 'Qatar', 'nz': 'New Zealand' };
    if (alias[t]) return alias[t];
    return Object.keys(D.markets).find((m) => m.toLowerCase() === t) || null;
  }
  const regionByCountry = { oman: 'gulf', kuwait: 'gulf', bahrain: 'gulf', thailand: 'sea', indonesia: 'sea', vietnam: 'sea', philippines: 'sea', france: 'europe', belgium: 'europe', italy: 'europe', spain: 'europe', ireland: 'europe', poland: 'europe', sweden: 'europe' };

  $('#advisorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const custom = $('#advisorCustom').value.trim();
    const out = $('#advisorOut');
    if (!market && !custom) {
      out.innerHTML = `<div class="advisor-empty"><span class="compass">${icon('compass')}</span><h3>Pick a destination first</h3><p>Choose a market above, or type any country or city.</p></div>`;
      return;
    }
    const known = market || findMarket(custom);
    const name = known || custom;
    const info = known ? D.markets[known] : null;
    const regionKey = info ? info.region : (regionByCountry[custom.toLowerCase()] || 'other');
    const R = D.regions[regionKey];
    const port = info ? info.port : 'your nearest major seaport or airport';
    const notes = $('#advisorNotes').value.trim();

    const points = [
      ['Freight and port choice', `Plan sea freight in reefer containers from a major Indian seaport to ${port}; air freight may suit time-sensitive or premium fruit. Confirm onward delivery with your forwarder.`],
      ['Product-specific handling', 'Agree temperature, ventilation and humidity for each product. Onions, fresh fruit and leafy vegetables usually need different container settings, so mixed loads must be planned carefully.'],
      ['Import documentation', R.docs],
      ['Quality, packing and labels', 'Agree grade, size, residue limits and any inspection or testing upfront, along with carton type, traceability details and label language.'],
      ['Commercial terms', 'Agree FOB or CIF with a named port, and clarify insurance, destination charges, clearance and inland delivery. Include inspection and claims arrangements in the order.'],
    ];

    out.innerHTML = `
      <div class="advice">
        <p class="eyebrow eyebrow-mango">Advice for ${esc(name)}</p>
        <p class="advice-intro">${esc(R.intro)}${role ? ' ' + esc(D.roleTips[role]) : ''}</p>
        ${notes ? `<p class="advice-note">${icon('chat')}We’ll factor in “${esc(notes)}” when we reply to your enquiry.</p>` : ''}
        <div class="advice-products">
          ${R.products.map(([id, why]) => { const p = byId[id]; return `
            <div class="advice-product">
              <img src="${imgOf(p)}" alt="" loading="lazy" />
              <div><h4>${esc(p.name)}</h4><p>${esc(why)}</p></div>
              <button type="button" class="chip chip-sm" data-quote="${p.id}">${icon('plus')} Add to quote</button>
            </div>`; }).join('')}
        </div>
        <h4 class="advice-sub">Shipping points to plan for</h4>
        <ol class="advice-points">${points.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
        <p class="small muted-light">These are general suggestions, not regulatory advice. Please confirm requirements with your local authorities. Availability, grades and terms are discussed per enquiry.</p>
        <a href="#enquiry" class="btn btn-mango" id="adviceToEnquiry">Send an enquiry ${icon('arrow-r')}</a>
      </div>`;
    syncQuote();
    $('#adviceToEnquiry').addEventListener('click', () => {
      if (!$('#fCountry').value) $('#fCountry').value = name;
      if (info && !$('#fPort').value) $('#fPort').value = info.port.split(/,| or /)[0].trim();
    });
    if (window.innerWidth < 900) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ---------- Enquiry form ----------
  let interest = 'Buying (export)';
  const seg = $('#interest');
  function setInterest(v) {
    interest = v;
    seg.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.value === v));
  }
  seg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setInterest(b.dataset.value); });
  document.querySelectorAll('a[data-interest]').forEach((a) => a.addEventListener('click', () => setInterest(a.dataset.interest)));

  const form = $('#enquiryForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#formError');
    const f = Object.fromEntries(new FormData(form));
    form.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    const missing = [];
    ['name', 'company', 'email', 'country', 'message'].forEach((k) => {
      if (!String(f[k] || '').trim()) { missing.push(k); form.elements[k].classList.add('invalid'); }
    });
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { missing.push('email'); form.elements.email.classList.add('invalid'); }
    if (quote.size === 0) missing.push('products');
    if (missing.length) {
      err.textContent = quote.size === 0 && missing.length === 1
        ? 'Please select at least one product.'
        : 'Please fill in the highlighted fields' + (quote.size === 0 ? ' and select at least one product.' : '.');
      const first = form.querySelector('.invalid');
      if (first) first.focus();
      return;
    }
    err.textContent = '';
    const products = [...quote].map((id) => byId[id].name).join(', ');
    const body = [
      `Interested in: ${interest}`,
      `Products: ${products}`,
      '',
      `Name: ${f.name}`,
      `Company: ${f.company}`,
      `Email: ${f.email}`,
      f.phone ? `Phone / WhatsApp: ${f.phone}` : null,
      `Country: ${f.country}`,
      f.port ? `Destination port: ${f.port}` : null,
      f.quantity ? `Estimated quantity: ${f.quantity}` : null,
      '',
      f.message,
    ].filter((l) => l !== null).join('\n');
    const subject = `Export enquiry — ${f.company} (${f.country})`;
    window.location.href = `mailto:${D.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#formSuccess').hidden = false;
    form.classList.add('sent');
  });
  $('#formReset').addEventListener('click', () => {
    form.reset();
    quote.clear(); sessionStorage.removeItem('hanvika-quote'); syncQuote();
    setInterest('Buying (export)');
    $('#formSuccess').hidden = true;
    form.classList.remove('sent');
  });

  // ---------- Reveal on scroll ----------
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  // FAQ: one open at a time
  document.querySelectorAll('#faqList details').forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('#faqList details').forEach((o) => { if (o !== d) o.open = false; });
  }));

  $('#year').textContent = new Date().getFullYear();
  syncQuote();
})();
