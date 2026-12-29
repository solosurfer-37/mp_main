
// ===== Back to Top Button =====
(function () {
  const btn = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (window.scrollY > 300) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
})();




  /* Header scroll state */
  const orbitShell = document.getElementById('orbitShell');
  window.addEventListener('scroll', () => {
    orbitShell.classList.toggle('is-scrolled', window.scrollY > 16);
  }, { passive:true });

  /* Desktop dropdowns */
  function orbitToggleDesktop(id){
    const li = document.getElementById(id);
    const isOpen = li.classList.contains('is-open');
    document.querySelectorAll('.orbit-links > li.is-open').forEach(el=>{
      el.classList.remove('is-open');
      const b = el.querySelector('button'); if(b) b.setAttribute('aria-expanded','false');
    });
    if(!isOpen){
      li.classList.add('is-open');
      const b = li.querySelector('button'); if(b) b.setAttribute('aria-expanded','true');
    }
  }
  document.addEventListener('click', e=>{
    if(!e.target.closest('.orbit-links > li')){
      document.querySelectorAll('.orbit-links > li.is-open').forEach(el=>{
        el.classList.remove('is-open');
        const b = el.querySelector('button'); if(b) b.setAttribute('aria-expanded','false');
      });
    }
  });

  /* Mobile full-screen menu */
  const orbitBurger = document.getElementById('orbitBurger');
  const orbitMobile = document.getElementById('orbitMobile');
  function orbitToggleMobile(){
    const isOpen = orbitMobile.classList.contains('is-open');
    orbitMobile.classList.toggle('is-open');
    orbitBurger.classList.toggle('is-active');
    orbitBurger.setAttribute('aria-expanded', String(!isOpen));
    document.body.style.overflow = isOpen ? '' : 'hidden';
  }

  /* Mobile accordion (Industries/Products) */
  function orbitToggleSub(id){
    const li = document.getElementById(id);
    const isOpen = li.classList.contains('d-open');
    document.querySelectorAll('.orbit-mobile-nav > li.d-open').forEach(el=>{
      if(el.id !== id){
        el.classList.remove('d-open');
        const b = el.querySelector('.orbit-mobile-toggle'); if(b) b.setAttribute('aria-expanded','false');
      }
    });
    li.classList.toggle('d-open', !isOpen);
    const btn = li.querySelector('.orbit-mobile-toggle'); if(btn) btn.setAttribute('aria-expanded', String(!isOpen));
  }

  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' && orbitMobile.classList.contains('is-open')) orbitToggleMobile();
  });


  let orbitHoverTimer = null;

document.querySelectorAll('.orbit-links > li').forEach(li => {
  li.addEventListener('mouseenter', () => {
    clearTimeout(orbitHoverTimer);
    document.querySelectorAll('.orbit-links > li.is-open').forEach(el => {
      if (el !== li) {
        el.classList.remove('is-open');
        const b = el.querySelector('button');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
    li.classList.add('is-open');
    const btn = li.querySelector('button');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  });

  li.addEventListener('mouseleave', () => {
    orbitHoverTimer = setTimeout(() => {
      li.classList.remove('is-open');
      const btn = li.querySelector('button');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }, 250); // forgiveness window in ms
  });
});





// main page pr hero me animations 

  const heroItems = document.querySelectorAll(
    ".hero-text h1, .hero-text h2, .hero-text h3, .hero-text p, .hero-text h4,.Cta-btn"
  );

  // Pehle sabko gayab karo bina move kiye
  heroItems.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "none";
    el.style.visibility = "visible"; // Ensure hidden na ho
  });

  // Ek ek karke fade-in
  heroItems.forEach((el, index) => {
    setTimeout(() => {
      el.style.transition = "opacity 0.8s ease";
      el.style.opacity = "1";
    }, index * 500);
  });


// stats counter 
        document.addEventListener('DOMContentLoaded', () => {
            const counters = document.querySelectorAll('.stat-number');
            const duration = 2000;

            const formatNumber = (num) => {
                return num.toLocaleString('en-US');
            };

            const animateCounter = (counter) => {
                if (counter.dataset.animated) return;
                counter.dataset.animated = 'true';

                const target = parseInt(counter.dataset.target);
                const suffix = counter.dataset.suffix || '';
                let startTime = null;

                const step = (timestamp) => {
                    if (!startTime) startTime = timestamp;
                    const progress = timestamp - startTime;
                    const percentage = Math.min(progress / duration, 1);
                    const eased = percentage * (2 - percentage);
                    const value = Math.floor(eased * target);

                    counter.textContent = formatNumber(value) + suffix;

                    if (percentage < 1) {
                        requestAnimationFrame(step);
                    } else {
                        counter.textContent = formatNumber(target) + suffix;
                    }
                };

                requestAnimationFrame(step);
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target
                            .querySelectorAll('.stat-number')
                            .forEach(animateCounter);

                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            const section = document.querySelector('.stats-section');
            observer.observe(section);
        });
    


// industry track 
//     const industryTrack = document.getElementById('mp-industryTrack');
// const industryPrev  = document.getElementById('mp-industryPrev');
// const industryNext  = document.getElementById('mp-industryNext');

// function industryScrollAmount(){
//   const card = industryTrack.querySelector('.mp-industry-card');
//   return card ? card.offsetWidth + 24 : 300;
// }
// industryPrev.addEventListener('click', () => {
//   industryTrack.scrollBy({ left: -industryScrollAmount(), behavior: 'smooth' });
// });
// industryNext.addEventListener('click', () => {
//   industryTrack.scrollBy({ left: industryScrollAmount(), behavior: 'smooth' });
// });

// Industries: infinite autoplay + buttons + dots
(() => {
  const track = document.getElementById('mp-industryTrack');
  if (!track) return;
  const prev = document.getElementById('mp-industryPrev');
  const next = document.getElementById('mp-industryNext');
  const dotsBox = document.querySelector('.mp-industry-dots');

  const DURATION = 1000; // slide transition (ms)
  const DELAY = 3500;    // autoplay gap (ms)

  // loop ke liye dono side copies
  const cards = [...track.children];
  const n = cards.length;
  const copy = card => {
    const c = card.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('a').forEach(a => a.tabIndex = -1);
    return c;
  };
  track.prepend(...cards.map(copy));
  track.append(...cards.map(copy));

  const step = () => cards[0].offsetWidth + 24;
  const current = () => Math.round(track.scrollLeft / step());
  const activeIndex = () => current() % n;

  // chupke se beech wale (original) set pe wapas
  function normalize() {
    const set = step() * n;
    if (track.scrollLeft < set - step() / 2) track.scrollLeft += set;
    else if (track.scrollLeft >= 2 * set - step() / 2) track.scrollLeft -= set;
  }

  let raf;
  function glide(to) {
    cancelAnimationFrame(raf);
    const from = track.scrollLeft, start = performance.now();
    raf = requestAnimationFrame(function frame(now) {
      const t = Math.min(Math.max(now - start, 0) / DURATION, 1);
      const ease = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      track.scrollLeft = from + (to - from) * ease;
      if (t < 1) raf = requestAnimationFrame(frame);
    });
  }
  function move(dir) {
    normalize();
    glide((current() + dir) * step());
  }

  let timer, settle, index = 0;
  const stop = () => clearInterval(timer);
  const restart = () => {
    stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => { if (!document.hidden) move(1); }, DELAY);
  };

  const dots = cards.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => {
      normalize();
      glide((n + i) * step());
      restart();
    });
    return dot;
  });
  dotsBox?.replaceChildren(...dots);
  const paint = () =>
    dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIndex()));

  prev?.addEventListener('click', () => { move(-1); restart(); });
  next?.addEventListener('click', () => { move(1); restart(); });

  track.addEventListener('scroll', () => {
    index = activeIndex();
    paint();
    clearTimeout(settle);
    settle = setTimeout(normalize, 150);
  }, { passive: true });

  // mouse ya finger ho to ruk jao
  track.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') stop(); });
  track.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') restart(); });
  track.addEventListener('touchstart', () => { stop(); cancelAnimationFrame(raf); }, { passive: true });
  track.addEventListener('touchend', restart, { passive: true });
  track.addEventListener('touchcancel', restart, { passive: true });

  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    track.scrollLeft = (n + index) * step();
  });

  track.scrollLeft = n * step();
  paint();
  restart();
})();


//about us reveal 
// Scroll reveal
(function(){
  const els = document.querySelectorAll('.os-reveal');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  },{threshold:.12});
  els.forEach(el=>obs.observe(el));
})();

// Animated counters
document.addEventListener('DOMContentLoaded',()=>{
  const counters = document.querySelectorAll('.stat-number');
  const dur = 2000;
  const fmt = n => n.toLocaleString('en-US');
  const animate = c => {
    if(c.dataset.animated) return;
    c.dataset.animated='true';
    const target=parseInt(c.dataset.target);
    const suffix=c.dataset.suffix||'';
    let t0=null;
    const step=ts=>{
      if(!t0)t0=ts;
      const prog=Math.min((ts-t0)/dur,1);
      const eased=prog*(2-prog);
      c.textContent=fmt(Math.floor(eased*target))+suffix;
      if(prog<1)requestAnimationFrame(step);
      else c.textContent=fmt(target)+suffix;
    };
    requestAnimationFrame(step);
  };
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.querySelectorAll('.stat-number').forEach(animate); obs.unobserve(e.target); }
    });
  },{threshold:.5});
  const sec=document.querySelector('.stats-section');
  if(sec) obs.observe(sec);
});










(() => {
  const grid = document.querySelector('.mp-why-grid');
  if (!grid || !('IntersectionObserver' in window)) return;

  grid.classList.add('mp-reveal');
  const io = new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    grid.classList.add('is-visible');
    obs.disconnect();
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  io.observe(grid);
})();


(() => {
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll(
    '.mp-why-grid, .mp-spec-section .mp-section-head, .mp-spec-layout'
  );
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      obs.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(t => { t.classList.add('mp-reveal'); io.observe(t); });
})();