/* MMama Sharing: languages (EN / BM / 中文) and scroll effects. Uses fx-kit.js and vendor/gsap. */
(function () {
  const { FX, $, $$ } = MZFX;
  const I = MZFX.dictI18n({ key: 'mmamaLang', dict: window.MM_DICT, patterns: window.MM_PATTERNS, onChange: () => initFX() });
  I.refresh();

  // product cards pop in as they come into view (also after filtering)
  const io = FX ? new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const c = e.target, k = [...c.parentNode.children].filter(x => !x.classList.contains('hide')).indexOf(c) % 4;
    setTimeout(() => c.classList.add('popped'), k * 80); io.unobserve(c); }), { rootMargin: '0px 0px -6% 0px' }) : null;
  if (io) $$('.prod').forEach(p => { p.classList.add('pop'); io.observe(p); });

  let ctx = null, hearts = null;
  function initFX() {
    if (ctx) ctx.revert();
    if (!FX) return;
    const zh = I.lang === 'zh';
    ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      MZFX.kinetic('#heroH', { stagger: zh ? .05 : .08, delay: .2 });
      gsap.from('#blobPath', { scale: 0, transformOrigin: '50% 50%', duration: 1.3, ease: 'back.out(1.4)', delay: .1 });

      // hero pinned: stickers float off (parallax), zoom into the photo, a soft white circle opens onto the page
      const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: () => 'top ' + MZFX.hb() + 'px', end: '+=110%', scrub: .7, pin: true } });
      tl.to('.hero .txt', { y: -90, opacity: 0, ease: 'power1.in', duration: .3 }, 0)
        .to('.stk.s1', { y: -260, x: -80, rotate: -14, opacity: 0, ease: 'none', duration: .45 }, 0)
        .to('.stk.s2', { y: -340, x: 90, rotate: 12, opacity: 0, ease: 'none', duration: .45 }, 0)
        .to('.stk.s3', { y: -200, x: -40, rotate: 8, opacity: 0, ease: 'none', duration: .45 }, 0)
        .to('#heroImg', { scale: 1.9, yPercent: 8, transformOrigin: '50% 40%', ease: 'power2.in', duration: .65 }, .05)
        .to('.hero .blob', { scale: 2.6, transformOrigin: '50% 60%', ease: 'power2.in', duration: .65 }, .05)
        .fromTo('#veil', { clipPath: 'circle(0% at 70% 60%)' }, { clipPath: 'circle(150% at 70% 60%)', ease: 'power2.in', duration: .35 }, .65);

      // trust row also slides with the scroll
      gsap.fromTo('.trust', { x: 0 }, { x: -180, ease: 'none', scrollTrigger: { trigger: '.trust', start: 'top bottom', end: 'bottom top', scrub: true } });

      // categories: kinetic heading; tiles slide sideways on wide screens, photos drift inside
      MZFX.kinetic('#colsH', { trigger: '#cols', start: 'top 75%', stagger: zh ? .05 : .08 });
      mm.add('(min-width: 1001px)', () => {
        const track = $('#cgrid'), dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const hz = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#cols', start: () => 'top ' + MZFX.hb() + 'px', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
        $$('.ctile img').forEach(im => gsap.fromTo(im, { xPercent: -6, scale: 1.15 }, { xPercent: 6, scale: 1.15, ease: 'none', scrollTrigger: { trigger: im.parentNode, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } }));
      });
      mm.add('(max-width: 1000px)', () => {
        $$('.ctile img').forEach(im => gsap.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
      });

      MZFX.kinetic('#shopH', { trigger: '#shop', start: 'top 75%', stagger: zh ? .05 : .08 });

      // how it works: pinned on wide screens, the three steps light up in turn
      MZFX.kinetic('#howH', { trigger: '#how', start: 'top 70%', stagger: zh ? .04 : .07 });
      const steps = $$('#hgrid > div'), light = k => steps.forEach((s, i) => s.classList.toggle('on', i === k));
      mm.add('(min-width: 1001px)', () => {
        ScrollTrigger.create({ trigger: '#how', start: () => 'top ' + MZFX.hb() + 'px', end: '+=90%', pin: true, anticipatePin: 1, scrub: true, onUpdate: s => light(Math.min(2, Math.floor(s.progress * 3))) });
      });
      mm.add('(max-width: 1000px)', () => steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 65%', end: 'bottom 65%', onToggle: self => self.isActive && light(i) })));
      $$('#hgrid .ic').forEach(ic => gsap.fromTo(ic, { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: .7, ease: 'back.out(2.2)', scrollTrigger: { trigger: ic, start: 'top 85%' } }));

      // footer: liquid edge, kinetic name, a little burst of petals
      MZFX.liquid($('#wavePath'), '#foot', { h: 90, waves: 2.5, amp: 28 });
      MZFX.kinetic('#footH', { trigger: '#foot', start: 'top 85%', stagger: .04 });
      ScrollTrigger.create({ trigger: '#foot', start: 'top 75%', once: true, onEnter: () => hearts && hearts.burst(40) });
    });
    ScrollTrigger.refresh();
  }

  if (!FX) $('#wavePath').setAttribute('d', MZFX.wavePath(1, 90));
  MZFX.blob($('#blobPath'), { r: 78, amp: 9, speed: .007 });
  MZFX.particles($('#bubbles'), { shape: 'bubble', colors: ['rgba(205,185,166,.55)', 'rgba(217,139,122,.4)', 'rgba(255,255,255,.8)'], count: innerWidth < 640 ? 10 : 20, dir: 'up', size: [6, 16], speed: .35 });
  hearts = MZFX.particles($('#hearts'), { shape: 'petal', colors: ['#d98b7a', '#cdb9a6', '#f6f3ef'], count: 0, size: [5, 9], burstFrom: [.5, 1] });
  initFX();
  addEventListener('load', () => FX && ScrollTrigger.refresh());
})();
