// Smooth scrolling on computers: the page glides to where the wheel or trackpad sends it.
// Phones and tablets keep their own scrolling. Visitors who asked for less motion get none of this.
// Keys, the scroll bar and "find in page" work as usual, also in the middle of a glide.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CATCH_UP = 6.5; // how quickly the page follows; lower is softer
const root = document.documentElement;
const computer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

let frame = 0;     // the running animation frame, 0 when the page is at rest
let last = 0;      // time of the previous step
let now = 0;       // where the page is, in fractions of a pixel
let target = 0;    // where it is going
let placed = 0;    // where the browser really put it
let ride: { from: number; start: number; length: number } | null = null; // a jump link in progress

const furthest = () => root.scrollHeight - root.clientHeight;
/** The page stands still behind the popup and the phone menu. */
const locked = () => root.style.overflow === 'hidden' || !!document.querySelector('dialog[open]');

/** True when something under the mouse, such as a long text field, still has room to scroll itself. */
function scrollsItself(el: Element | null, down: boolean) {
  for (; el && el !== document.body && el !== root; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (down ? el.scrollTop < el.scrollHeight - el.clientHeight - 1 : el.scrollTop > 0) return true;
  }
  return false;
}

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  ride = null;
}

function start() {
  if (frame) return;
  now = target = placed = scrollY;
  last = performance.now();
  frame = requestAnimationFrame(step);
}

function step(time: number) {
  if (locked()) return stop();
  const seconds = Math.min(Math.max(time - last, 0) / 1000, 0.05);
  last = time;

  // Something else moved the page too (a key, the scroll bar, a picture that just loaded): go along with it.
  const moved = scrollY - placed;
  if (Math.abs(moved) > 1.5) {
    now += moved;
    target += moved;
    if (ride) ride.from += moved;
  }
  target = Math.min(Math.max(target, 0), furthest());

  if (ride) {
    const t = Math.min(Math.max(time - ride.start, 0) / ride.length, 1);
    now = ride.from + (target - ride.from) * (t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4);
    if (t === 1) ride = null;
  } else {
    now += (target - now) * (1 - Math.exp(-CATCH_UP * seconds));
  }
  const arrived = !ride && Math.abs(target - now) < 0.4;
  if (arrived) now = target;

  scrollTo({ top: now, behavior: 'instant' });
  placed = scrollY;
  ScrollTrigger.update(); // moves the scroll animations in the same frame as the page
  frame = arrived ? 0 : requestAnimationFrame(step);
}

function onWheel(e: WheelEvent) {
  // Leave zooming, sideways scrolling and anything the browser is already handling alone.
  if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
  if (locked()) return;
  const down = e.deltaY > 0;
  if (!frame) {
    if (scrollsItself(e.target as Element, down)) return;
    if (down ? scrollY >= furthest() - 1 : scrollY <= 0) return; // at the very end the browser does its own little bounce
  }
  e.preventDefault();
  start();
  if (ride) { ride = null; target = now; }
  const unit = e.deltaMode === 1 ? 17 : e.deltaMode === 2 ? innerHeight : 1; // some mice count in lines or pages
  target = Math.min(Math.max(target + e.deltaY * unit, 0), furthest());
}

/** Links to a place on the same page glide there. */
function onClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm.matches) return;
  const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
  const goal = link && document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!goal) return;
  e.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  // The keyboard carries on from here, as it does after a normal jump.
  if (!goal.hasAttribute('tabindex')) goal.tabIndex = -1;
  goal.focus({ preventScroll: true });
  if (!computer.matches) return goal.scrollIntoView({ behavior: 'smooth' });
  const top = goal.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(goal).scrollMarginTop);
  stop();
  start();
  target = Math.min(Math.max(top, 0), furthest());
  ride = { from: now, start: performance.now(), length: Math.min(700 + Math.abs(target - now) * 0.12, 1600) };
}

function apply() {
  stop();
  removeEventListener('wheel', onWheel);
  if (computer.matches) addEventListener('wheel', onWheel, { passive: false });
}
computer.addEventListener('change', apply);
apply();

addEventListener('touchstart', stop, { passive: true });
document.addEventListener('click', onClick);
