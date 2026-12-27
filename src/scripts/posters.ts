/** Gives each video its cover picture shortly before it comes into view, so covers further down don't slow the start of the page. */
const videos = document.querySelectorAll<HTMLVideoElement>('video[data-poster]');
const phone = matchMedia('(max-width: 599px)');
const start = () => {
  const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    const video = target as HTMLVideoElement;
    video.poster = (phone.matches && video.dataset.posterPhone) || video.dataset.poster!;
    observer.unobserve(video);
  }), { rootMargin: '1800px' });
  for (const video of videos) observer.observe(video);
};
if (document.readyState === 'complete') start(); else addEventListener('load', start);
