// Reusable scroll animations. Add data-animate="..." to any element, on any page.
//   reveal-up   first child unmasks upwards in step with the scroll, done at mid-screen
//   reveal-up-wide  the same, but not on phones
//   slide-out-left  first child slides away to the left in step with the scroll, from mid-screen up
//   slide-up    first child slides up into place once, when a third of it shows
//   slide-up-wide  the same, but not on phones; starts hidden, so it is safe at the top of a page
//   fade-out    the element itself fades away in step with the scroll as it leaves the top
//   grow-in     first child fades, rises and grows to full size once, when most of it shows
//   expand-in   first child fades in while growing to full size in place, once; starts hidden
//   unmask-right  first child unmasks from the left in place, once, on every screen; starts hidden
//   float-in    first child fades in while rising a little, once; starts hidden
//   unmask-up   first child unmasks from the bottom in place, once (phones only)
//   unmask-up-slow  the same, slower, on every screen; starts hidden
//   unmask-down-wide  first child unmasks from the top in place, once (not on phones); starts hidden
//   fade-in-wide  the element itself fades in once, when a third of it shows (not on phones)
//   reveal-right  unmasks from the left in place, once, on entering the screen (not on phones)
//   wipe-right  wipes in from the left once, on entering the screen (not on phones)
//   settle      the element itself starts twice as large and settles to its size as its parent scrolls into view
//   follow-mouse  the element itself slides and turns a little towards the mouse (computers only)
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Scroll positions are measured on load, so measure again whenever the page gets longer or shorter
// (a tab, "Read more"). Otherwise the animations below that point stop halfway.
let pageHeight = document.body.offsetHeight;
new ResizeObserver(() => {
  if (Math.abs(document.body.offsetHeight - pageHeight) < 1) return;
  pageHeight = document.body.offsetHeight;
  ScrollTrigger.refresh(true); // true: waits until scrolling stops
}).observe(document.body);

const shown = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-animate="${name}"]`);
const mm = gsap.matchMedia();

/** Plays an animation once, when the given share of el is visible. Returns a cleanup. */
function playWhenVisible(el: Element, share: number, animation: gsap.core.Animation) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    animation.play();
    observer.disconnect();
  }, { threshold: share });
  observer.observe(el);
  return () => observer.disconnect();
}

function revealUp(el: HTMLElement) {
  gsap.fromTo(el.firstElementChild,
    { yPercent: 100, clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' },
    {
      yPercent: 0, clipPath: shown, ease: 'none',
      // clamp: near the end of a page there may not be enough scroll left to reach mid-screen
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'clamp(center center)', scrub: true },
    });
}

function slideUp(el: HTMLElement, clearProps: string) {
  return playWhenVisible(el, 0.33, gsap.fromTo(el.firstElementChild,
    { yPercent: 100, clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
    { yPercent: 0, clipPath: shown, duration: 1.2, ease: 'power2.inOut', paused: true, clearProps }));
}

mm.add('(prefers-reduced-motion: no-preference)', () => {
  all('reveal-up').forEach(revealUp);

  all('slide-out-left').forEach((el) => {
    gsap.fromTo(el.firstElementChild,
      { xPercent: 0, clipPath: shown },
      {
        xPercent: -100, clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'center center', end: 'bottom top', scrub: true },
      });
  });

  all('fade-out').forEach((el) => {
    gsap.fromTo(el, { opacity: 1 }, {
      opacity: 0, ease: 'sine.out',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  all('settle').forEach((el) => {
    gsap.fromTo(el, { transformPerspective: 100, z: 50, yPercent: -16 }, {
      z: 0, yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true },
    });
  });

  // These watch what is really visible, so they also work inside a reveal-up.
  const stops = [
    ...all('slide-up').map((el) => slideUp(el, 'transform,clipPath')),
    ...all('unmask-up-slow').map((el) => playWhenVisible(el, 0.33, gsap.fromTo(el.firstElementChild,
      { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
      // ends on none, so the mask doesn't cut off the keyboard focus ring
      { clipPath: shown, duration: 1.7, ease: 'power2.inOut', paused: true, onComplete: () => { gsap.set(el.firstElementChild, { clipPath: 'none' }); } }))),
    ...all('expand-in').map((el) => playWhenVisible(el, 0.2, gsap.timeline({ paused: true })
      .fromTo(el.firstElementChild, { scale: 0.8 }, { scale: 1, duration: 1.2, ease: 'power2.inOut', clearProps: 'transform' }, 0)
      .fromTo(el.firstElementChild, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'none' }, 0))),
    ...all('unmask-right').map((el) => playWhenVisible(el, 0.2, gsap.fromTo(el.firstElementChild,
      { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
      { clipPath: shown, duration: 1.2, ease: 'power2.inOut', paused: true, onComplete: () => { gsap.set(el.firstElementChild, { clipPath: 'none' }); } }))),
    ...all('float-in').map((el) => playWhenVisible(el, 0.2, gsap.fromTo(el.firstElementChild,
      { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'sine.inOut', paused: true, clearProps: 'transform' }))),
    ...all('grow-in').map((el) => playWhenVisible(el, 0.7, gsap.timeline({ paused: true })
      .fromTo(el.firstElementChild, { y: 120, scale: 0.8 }, { y: 0, scale: 1, duration: 1.2, ease: 'power2.inOut', clearProps: 'transform' }, 0)
      .fromTo(el.firstElementChild, { opacity: 0 }, { opacity: 1, duration: 0.96, ease: 'power2.inOut' }, 0))),
  ];
  return () => stops.forEach((stop) => stop());
});

mm.add('(max-width: 599px) and (prefers-reduced-motion: no-preference)', () => {
  const stops = all('unmask-up').map((el) => playWhenVisible(el, 0.33, gsap.fromTo(el.firstElementChild,
    { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
    { clipPath: shown, duration: 1.2, ease: 'power2.inOut', paused: true, clearProps: 'clipPath' })));
  return () => stops.forEach((stop) => stop());
});

mm.add('(min-width: 600px) and (prefers-reduced-motion: no-preference)', () => {
  all('reveal-up-wide').forEach(revealUp);

  const stops = [
    ...all('fade-in-wide').map((el) => playWhenVisible(el, 0.33,
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.inOut', paused: true }))),
    ...all('slide-up-wide').map((el) => slideUp(el, 'transform')),
    ...all('unmask-down-wide').map((el) => playWhenVisible(el, 0.33, gsap.fromTo(el.firstElementChild,
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' },
      { clipPath: shown, duration: 1.2, ease: 'power2.inOut', paused: true }))),
  ];

  // This, slide-up-wide and unmask-down-wide start hidden through global.css, so they never flash before this script runs.
  all('reveal-right').forEach((el) => {
    gsap.fromTo(el,
      { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
      {
        clipPath: shown, duration: 1.2, ease: 'power2.inOut',
        scrollTrigger: { trigger: el, start: 'top bottom', once: true },
      });
  });

  all('wipe-right').forEach((el) => {
    gsap.fromTo(el,
      { xPercent: -100, clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
      {
        xPercent: 0, clipPath: shown, duration: 1.2, ease: 'power2.inOut', clearProps: 'transform,clipPath',
        scrollTrigger: { trigger: el, start: 'top bottom', once: true },
      });
  });

  return () => stops.forEach((stop) => stop());
});

mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
  const titles = all('follow-mouse');
  if (!titles.length) return;
  gsap.set(titles, { transformPerspective: 900 });
  const follow = (e: PointerEvent) => {
    const side = (e.clientX / innerWidth) * 2 - 1; // -1 at the left edge, 1 at the right
    titles.forEach((title) => {
      // Less movement when there is little room beside the title, so it never leaves the screen.
      const room = Math.min(1, title.parentElement!.getBoundingClientRect().left / 150);
      gsap.to(title, { x: side * room * innerWidth * 0.05, rotationY: side * room * -18, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
    });
  };
  addEventListener('pointermove', follow, { passive: true });
  return () => removeEventListener('pointermove', follow);
});
