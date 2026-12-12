'use client';

import { useEffect, useRef } from 'react';

export default function ViewportVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;

    function syncPlayback() {
      if (!video) return;
      if (!inView || document.hidden || motion.matches) {
        video.pause();
      } else {
        void video.play().catch(() => { /* Native controls allow manual playback. */ });
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      syncPlayback();
    }, { threshold: [0, 0.25] });
    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);
    motion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      motion.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, [src]);

  return <video ref={player} src={src} poster={poster} aria-label={label} muted loop playsInline controls preload="metadata" />;
}
