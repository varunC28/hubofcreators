/** Plays each video only while it is on (or nearly on) screen. Skips ones where allowed() is false. */
export function playOnScreen(videos: Iterable<HTMLVideoElement>, allowed: (video: HTMLVideoElement) => boolean = () => true) {
  const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    const video = target as HTMLVideoElement;
    // play() rejects when there is no matching source or the browser blocks autoplay; the poster stays.
    if (!isIntersecting) video.pause();
    else if (allowed(video)) video.play().catch(() => {});
  }), { rootMargin: '200px' });
  for (const video of videos) observer.observe(video);
}
