"use client";

import { useEffect, useRef } from "react";

export function AnimatedCarScene() {
  const footage = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = footage.current;
    if (!video) return;
    video.playbackRate = 1.15;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const syncPlayback = () => {
      if (motionPreference.matches || !inView) video.pause();
      else void video.play().catch(() => undefined);
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncPlayback();
        }, { rootMargin: "120px" })
      : null;
    if (observer) observer.observe(video);
    else { inView = true; syncPlayback(); }
    motionPreference.addEventListener("change", syncPlayback);
    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return <div className="animated-road-scene" role="img" aria-label="Real footage of cars passing on a stationary country road">
    <video ref={footage} className="road-scene-footage" poster="/videos/drivevault-road-poster.jpg" muted loop playsInline preload="metadata" aria-hidden="true">
      <source src="/videos/drivevault-road-footage.mp4" type="video/mp4"/>
    </video>
    <div className="road-scene-label"><span>THE OPEN ROAD</span><span>DRIVEVAULT / 01</span></div>
    <span className="road-scene-index">01 - 03</span>
  </div>;
}
