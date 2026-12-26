import React, {useEffect, useRef} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';

type Props = {
  scene: 'log' | 'analytics' | 'week' | 'moments' | 'modules' | 'extensions';
  label: string;
  children: React.ReactNode;
};

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * A silent "How it works" clip that follows the site theme. It starts when it
 * scrolls into view, unless the reader prefers reduced motion.
 */
export default function HowItWorksClip({scene, label, children}: Props) {
  const isBrowser = useIsBrowser();
  const {colorMode} = useColorMode();
  const video = useRef<HTMLVideoElement>(null);
  const base = useBaseUrl(`/img/app/how-it-works/${scene}-${colorMode}`);

  useEffect(() => {
    const el = video.current;
    if (!el) return undefined;
    el.muted = true;
    const query = window.matchMedia(REDUCED_MOTION);
    if (query.matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.play().catch(() => {});
      },
      {threshold: 0.25},
    );
    observer.observe(el);
    // Turning reduced motion on while the page is open stops the clip.
    const stop = () => {
      if (!query.matches) return;
      observer.disconnect();
      el.pause();
    };
    query.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      query.removeEventListener('change', stop);
    };
  }, [isBrowser, base]);

  return (
    <figure style={{width: 300, maxWidth: '100%', margin: '0 auto 2rem'}}>
      {/* The box keeps the clip's shape before the video exists, so nothing shifts. */}
      <div style={{aspectRatio: '780 / 1700'}}>
        {isBrowser && (
          <video
            key={base}
            ref={video}
            src={`${base}.mp4`}
            poster={`${base}.png`}
            aria-label={label}
            muted
            playsInline
            loop
            controls
            preload="none"
            style={{display: 'block', width: '100%', height: '100%', borderRadius: 'var(--radius-card)'}}
          />
        )}
      </div>
      <figcaption style={{fontSize: '0.9rem', textAlign: 'center', marginTop: '0.5rem'}}>
        {children}
      </figcaption>
    </figure>
  );
}
