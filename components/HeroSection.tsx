'use client';

import React, {useEffect, useRef, useState, useCallback} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ScrollToPlugin} from 'gsap/ScrollToPlugin';
import {applyCheckerboardKey} from '@/lib/video-keyer';

interface HeroSectionProps {
  onBookCourtClick: () => void;
  onSkipToPrograms: () => void;
}

export default function HeroSection({
  onBookCourtClick,
  onSkipToPrograms,
}: HeroSectionProps) {
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingSmashRef = useRef(false);
  const hasCompletedSmashRef = useRef(false);
  const isAutoScrollingRef = useRef(false);
  const usingNativeAlphaWebmRef = useRef(false);

  const [videoReady, setVideoReady] = useState(false);
  const [smashFinished, setSmashFinished] = useState(false);

  // Fast 60fps canvas frame renderer:
  // Uses direct hardware-accelerated drawImage when playing the pre-matted VP9 alpha WebM,
  // and falls back to real-time checkerboard keying only if plain MP4 is used.
  const renderVideoFrameToCanvas = useCallback(() => {
    if (hasCompletedSmashRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) return;

    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 720;
    const useNativeAlpha = usingNativeAlphaWebmRef.current;

    const targetW = useNativeAlpha ? vw : 640;
    const targetH = useNativeAlpha ? vh : Math.round((vh / vw) * 640) || 360;

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d', {
      willReadFrequently: !useNativeAlpha,
    });
    if (!ctx) return;

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(video, 0, 0, targetW, targetH);

    if (!useNativeAlpha) {
      try {
        const frame = ctx.getImageData(0, 0, targetW, targetH);
        applyCheckerboardKey(frame.data, targetW, targetH);
        ctx.putImageData(frame, 0, 0);
      } catch {
        // Fallback if pixel read is restricted
      }
    }
  }, []);

  // Automatically scroll smoothly down to #programs once the smash video finishes
  const triggerSmoothAdvanceToPrograms = useCallback(() => {
    if (isAutoScrollingRef.current) return;
    isAutoScrollingRef.current = true;
    isPlayingSmashRef.current = false;
    hasCompletedSmashRef.current = true;
    setSmashFinished(true);

    // Clear canvas so the player does not reappear when scrolling back up
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }

    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const targetEl = document.getElementById('programs');
    const targetY = targetEl
      ? Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY)
      : window.innerHeight;

    gsap.to(window, {
      duration: 0.95,
      scrollTo: {y: targetY, autoKill: false},
      ease: 'power3.inOut',
      onComplete: () => {
        isAutoScrollingRef.current = false;
      },
    });
  }, []);

  // Start playing the smash video at 1.5x speed (0.5 faster than original) on the user's first scroll down
  const startVideoPlaybackOnFirstScroll = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (
      isPlayingSmashRef.current ||
      hasCompletedSmashRef.current ||
      isAutoScrollingRef.current
    ) {
      return;
    }

    isPlayingSmashRef.current = true;
    const currentSrc = video.currentSrc || '';
    if (currentSrc.includes('player-alpha.webm')) {
      usingNativeAlphaWebmRef.current = true;
    }

    // Play 0.5 faster than original 1.0x MP4 speed (1.5x)
    video.playbackRate = 1.5;

    if (video.duration && video.currentTime >= video.duration - 0.15) {
      video.currentTime = 0;
    }

    video.play().catch(() => {
      // If autoplay policy blocks, advance smoothly to #programs
      triggerSmoothAdvanceToPrograms();
    });
  }, [triggerSmoothAdvanceToPrograms]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = 1.5;

    const handleLoaded = () => {
      if (hasCompletedSmashRef.current) return;
      const currentSrc = video.currentSrc || '';
      if (currentSrc.includes('player-alpha.webm')) {
        usingNativeAlphaWebmRef.current = true;
      }
      video.playbackRate = 1.5;
      if (video.readyState >= 2) {
        setVideoReady(true);
        renderVideoFrameToCanvas();
      } else if (video.readyState >= 1 && !isPlayingSmashRef.current) {
        // Nudge currentTime to force Chromium to decode Frame 0 into HAVE_CURRENT_DATA
        video.currentTime = 0.001;
      }
    };

    const handleTimeUpdate = () => {
      if (hasCompletedSmashRef.current) return;
      if (video.readyState >= 2) {
        setVideoReady(true);
        renderVideoFrameToCanvas();
        // Trigger smooth auto-scroll right as the athlete clears the bottom of the frame (~2.0s)
        if (
          isPlayingSmashRef.current &&
          video.duration &&
          video.currentTime >= video.duration - 0.12
        ) {
          video.pause();
          triggerSmoothAdvanceToPrograms();
        }
      }
    };

    const handleSeeked = () => {
      if (hasCompletedSmashRef.current) return;
      if (video.readyState >= 2) {
        setVideoReady(true);
        renderVideoFrameToCanvas();
      }
    };

    const handleEnded = () => {
      triggerSmoothAdvanceToPrograms();
    };

    video.addEventListener('loadedmetadata', handleLoaded);
    video.addEventListener('loadeddata', handleLoaded);
    video.addEventListener('canplay', handleLoaded);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 1) {
      handleLoaded();
    }

    // 60fps requestAnimationFrame loop while video is actively playing
    let rafId = 0;
    const tick = () => {
      if (
        video &&
        !hasCompletedSmashRef.current &&
        video.readyState >= 2 &&
        !video.paused &&
        !video.ended
      ) {
        renderVideoFrameToCanvas();
        if (
          isPlayingSmashRef.current &&
          video.duration &&
          video.currentTime >= video.duration - 0.12
        ) {
          video.pause();
          triggerSmoothAdvanceToPrograms();
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Intercept the user's first downward scroll at the top of the page to play the video once
    // before scrolling down automatically once the video ends
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0 && window.scrollY < 80) {
        if (!hasCompletedSmashRef.current) {
          e.preventDefault();
          startVideoPlaybackOnFirstScroll();
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0 && window.scrollY < 80) {
        const deltaY = touchStartY - e.touches[0].clientY;
        if (deltaY > 12 && !hasCompletedSmashRef.current) {
          e.preventDefault();
          startVideoPlaybackOnFirstScroll();
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') &&
        window.scrollY < 80 &&
        !hasCompletedSmashRef.current
      ) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          startVideoPlaybackOnFirstScroll();
        }
      }
    };

    const handleWindowScroll = () => {
      // If user navigated past the hero section via navbar links, mark the one-time intro complete
      if (window.scrollY > 240 && !hasCompletedSmashRef.current) {
        hasCompletedSmashRef.current = true;
        isPlayingSmashRef.current = false;
        setSmashFinished(true);
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, {passive: false});
    window.addEventListener('touchstart', handleTouchStart, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: false});
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleWindowScroll, {passive: true});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleWindowScroll);
      video.removeEventListener('loadedmetadata', handleLoaded);
      video.removeEventListener('loadeddata', handleLoaded);
      video.removeEventListener('canplay', handleLoaded);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('ended', handleEnded);
    };
  }, [
    renderVideoFrameToCanvas,
    startVideoPlaybackOnFirstScroll,
    triggerSmoothAdvanceToPrograms,
  ]);

  return (
    <section
      id="hero"
      ref={heroWrapRef}
      data-testid="hero-section"
      className="relative w-full h-screen min-h-[680px] overflow-hidden select-none bg-[linear-gradient(135deg,#1E78D6_0%,#2E8DE6_48%,#5EB5F7_100%)]"
    >
      {/* =====================================================================
          LAYER 1 (z-index: 1): Sky Blue Gradient, Procedural Drifting Clouds & Top-Right Sun Flare
         ===================================================================== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <svg className="sr-only" aria-hidden="true">
          <defs>
            <filter
              id="cumulus-cloud-filter"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012"
                numOctaves="4"
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="42"
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
        </svg>

        {/* Top-Right Warm Sun Lens Flare */}
        <div className="absolute -top-36 -right-36 w-[720px] h-[720px] rounded-full opacity-95 bg-[radial-gradient(circle,rgba(255,255,255,0.98)_0%,rgba(255,250,230,0.68)_20%,rgba(170,220,255,0.28)_50%,rgba(30,120,214,0)_74%)]" />
        <div className="absolute top-0 right-0 w-[920px] h-[560px] opacity-35 origin-top-right -rotate-12 bg-[conic-gradient(from_195deg_at_92%_8%,transparent_0deg,rgba(255,255,255,0.6)_12deg,transparent_26deg,rgba(255,255,255,0.38)_42deg,transparent_62deg)]" />
        <div className="absolute top-[22%] right-[13%] w-6 h-6 rounded-full bg-emerald-200/35 blur-[2px]" />
        <div className="absolute bottom-[28%] left-[27%] w-16 h-16 rounded-full border border-emerald-200/30 bg-amber-200/10 blur-[2px]" />

        {/* Left Volumetric Cumulus Cloud Bank */}
        <div className="absolute top-[13%] -left-24 w-[500px] md:w-[660px] h-[540px] animate-cloud-slow [filter:url(#cumulus-cloud-filter)]">
          <div className="absolute top-6 left-8 w-64 h-64 rounded-full bg-white/95" />
          <div className="absolute top-24 left-36 w-72 h-60 rounded-full bg-white/90" />
          <div className="absolute top-48 left-12 w-80 h-64 rounded-full bg-[#F2F8FF]/95" />
          <div className="absolute top-64 left-44 w-72 h-56 rounded-full bg-white/85" />
          <div className="absolute top-36 left-2 w-60 h-60 rounded-full bg-[#DCEEFF]/90" />
        </div>

        {/* Right Volumetric Cumulus Cloud Bank */}
        <div className="absolute top-[32%] -right-24 w-[480px] md:w-[640px] h-[540px] animate-cloud-reverse [filter:url(#cumulus-cloud-filter)]">
          <div className="absolute top-10 right-8 w-64 h-64 rounded-full bg-white/95" />
          <div className="absolute top-32 right-32 w-80 h-64 rounded-full bg-white/90" />
          <div className="absolute top-60 right-10 w-96 h-72 rounded-full bg-[#EEF7FF]/95" />
          <div className="absolute top-76 right-48 w-72 h-60 rounded-full bg-white/85" />
        </div>

        {/* Lower-Right Soft Floating Cloud Cluster */}
        <div className="absolute bottom-[20%] right-[16%] w-64 h-40 animate-cloud-slow opacity-95 [filter:url(#cumulus-cloud-filter)]">
          <div className="absolute inset-0 rounded-full bg-white/95" />
          <div className="absolute -top-6 left-12 w-36 h-28 rounded-full bg-white" />
        </div>
      </div>

      {/* =====================================================================
          LAYER 2 (z-index: 2): Giant Slanted White Headline Behind the Player
         ===================================================================== */}
      <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center pointer-events-none px-4 pt-6">
        <div className="hero-headline-slant text-center flex flex-col items-center">
          <h1 className="font-display-slanted text-white text-[clamp(4.2rem,14.2vw,13.6rem)] leading-[0.88] tracking-[0.01em] drop-shadow-[0_14px_32px_rgba(15,41,66,0.22)] whitespace-nowrap">
            LET&apos;S START
          </h1>
          <span className="font-display-slanted text-white text-[clamp(4.4rem,14.8vw,14.2rem)] leading-[0.88] tracking-[0.01em] drop-shadow-[0_14px_32px_rgba(15,41,66,0.22)] whitespace-nowrap mt-1 md:mt-2">
            PLAYING
          </span>
        </div>
      </div>

      {/* =====================================================================
          LAYER 3 (z-index: 3): Clean Alpha-Matted Tennis Player Canvas
         ===================================================================== */}
      <div className="absolute inset-0 z-[3] flex items-center justify-center pointer-events-none">
        {/* Off-screen video element preferring the studio-matted VP9 alpha WebM for 60fps zero-lag transparency */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          suppressHydrationWarning
          className="fixed -left-[9999px] top-0 w-px h-px opacity-0 pointer-events-none"
          aria-label="Female tennis athlete jumping overhead smash animation"
        >
          <source src="/player-alpha.webm" type="video/webm" />
          <source src="/player.mp4" type="video/mp4" />
        </video>

        <div className="relative w-full h-full max-w-[1380px] mx-auto flex items-center justify-center">
          <canvas
            ref={canvasRef}
            data-testid="hero-player-canvas"
            suppressHydrationWarning
            className={`w-[125%] sm:w-[105%] md:w-[92%] lg:w-[86%] max-h-[94vh] object-contain translate-y-[2%] md:translate-y-[3%] transition-opacity duration-300 drop-shadow-[0_24px_36px_rgba(15,41,66,0.28)] ${
              videoReady && !smashFinished ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>

      {/* =====================================================================
          LAYER 4 (z-index: 4): Duplicate Foreground Text Overlay (Aligned Pixel-for-Pixel)
          Styled with color: transparent; -webkit-text-stroke: 2px rgba(255,255,255,0.85)
         ===================================================================== */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[4] flex flex-col items-center justify-center pointer-events-none px-4 pt-6"
      >
        <div className="hero-headline-slant text-center flex flex-col items-center">
          <span className="font-display-slanted text-stroke-front text-[clamp(4.2rem,14.2vw,13.6rem)] leading-[0.88] tracking-[0.01em] whitespace-nowrap">
            LET&apos;S START
          </span>
          <span className="font-display-slanted text-stroke-front text-[clamp(4.4rem,14.8vw,14.2rem)] leading-[0.88] tracking-[0.01em] whitespace-nowrap mt-1 md:mt-2">
            PLAYING
          </span>
        </div>
      </div>

      {/* =====================================================================
          LAYER 5 (z-index: 10): Foreground Bottom CTAs & Social Icons (Matching Reference)
         ===================================================================== */}
      <div className="absolute inset-x-0 bottom-0 z-[10] max-w-[1440px] mx-auto px-6 md:px-12 pb-7 md:pb-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        {/* Bottom-Left: Subtext + White CTA Button with Terracotta (#E86A33) Diagonal Right Accent Strip */}
        <div className="flex flex-col items-start">
          <p className="text-white text-lg md:text-[22px] font-medium tracking-tight mb-3.5 drop-shadow-sm">
            Elevate your game today.
          </p>
          <button
            type="button"
            onClick={() => {
              hasCompletedSmashRef.current = true;
              isPlayingSmashRef.current = false;
              videoRef.current?.pause();
              setSmashFinished(true);
              onBookCourtClick();
            }}
            className="group relative bg-white text-[#0F2942] px-7 md:px-9 py-3.5 md:py-4 clip-cta-skew border-r-[9px] border-[#E86A33] shadow-[0_14px_30px_rgba(15,41,66,0.22)] hover:bg-[#FFFDF9] hover:border-r-[13px] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="block unskew-text font-extrabold text-sm md:text-[17px] tracking-wider uppercase whitespace-nowrap">
              BOOK A COURT NOW
            </span>
          </button>
        </div>

        {/* Bottom-Right: Circular White Icon Buttons for Facebook, Twitter/X, and Instagram */}
        <div className="flex items-center gap-3.5 self-end">
          <a
            href="#community"
            onClick={(e) => {
              e.preventDefault();
              hasCompletedSmashRef.current = true;
              isPlayingSmashRef.current = false;
              videoRef.current?.pause();
              setSmashFinished(true);
              onSkipToPrograms();
            }}
            aria-label="Follow Court Action on Facebook"
            className="w-10 h-10 rounded-full bg-white text-[#1E78D6] flex items-center justify-center shadow-md hover:-translate-y-0.5 hover:bg-[#E86A33] hover:text-white transition-all duration-150"
          >
            <span className="font-extrabold text-lg leading-none font-sans">
              f
            </span>
          </a>
          <a
            href="#community"
            onClick={(e) => {
              e.preventDefault();
              hasCompletedSmashRef.current = true;
              isPlayingSmashRef.current = false;
              videoRef.current?.pause();
              setSmashFinished(true);
              onSkipToPrograms();
            }}
            aria-label="Follow Court Action on X Twitter"
            className="w-10 h-10 rounded-full bg-white text-[#1E78D6] flex items-center justify-center shadow-md hover:-translate-y-0.5 hover:bg-[#E86A33] hover:text-white transition-all duration-150"
          >
            <span className="font-extrabold text-sm leading-none font-sans">
              𝕏
            </span>
          </a>
          <a
            href="#community"
            onClick={(e) => {
              e.preventDefault();
              hasCompletedSmashRef.current = true;
              isPlayingSmashRef.current = false;
              videoRef.current?.pause();
              setSmashFinished(true);
              onSkipToPrograms();
            }}
            aria-label="Follow Court Action on Instagram"
            className="w-10 h-10 rounded-full bg-white text-[#1E78D6] flex items-center justify-center shadow-md hover:-translate-y-0.5 hover:bg-[#E86A33] hover:text-white transition-all duration-150"
          >
            <span className="w-4 h-4 border-2 border-current rounded-[4px] flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
