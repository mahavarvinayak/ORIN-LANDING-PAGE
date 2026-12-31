import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface FilmProps {
  src: string;
  paused: boolean;
}

/** Runs `task` once the page has finished loading and the main thread is idle, so a film never
    competes with the stills, fonts and scripts the visitor is waiting for. */
function afterLoad(task: () => void): () => void {
  let idleId: number | undefined;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let cancelled = false;

  const runWhenIdle = () => {
    if (cancelled) return;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(
        () => {
          if (!cancelled) task();
        },
        { timeout: 1500 },
      );
    } else {
      timeoutId = setTimeout(
        () => {
          if (!cancelled) task();
        },
        250,
      );
    }
  };

  if (document.readyState === "complete") runWhenIdle();
  else window.addEventListener("load", runWhenIdle, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", runWhenIdle);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  };
}

/** A silent loop laid over its still. It plays only while its section is near the window, and the
    still stays in view for visitors who ask for less motion. */
export function Film({ src, paused }: FilmProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const section = video?.closest("section");
    if (!video || !section || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    video.muted = true;
    let visible = false;
    // `armed` flips once the deferred start has run, so coming back into view plays right away.
    let armed = false;
    let pending = false;
    let cancelStart: (() => void) | undefined;

    const play = () => {
      // A refused play (battery saver, data saver) leaves the still showing.
      video.play().catch(() => undefined);
    };

    const start = () => {
      pending = false;
      armed = true;
      if (visible) play();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        if (!visible) {
          video.pause();
          return;
        }
        if (armed) {
          play();
          return;
        }
        if (pending) return;
        pending = true;
        cancelStart = afterLoad(start);
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelStart?.();
      video.pause();
    };
  }, [paused]);

  return (
    <video
      ref={ref}
      className="film"
      data-rolling={rolling}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setRolling(true)}
    />
  );
}

interface FilmToggleProps {
  paused: boolean;
  onToggle: () => void;
}

export function FilmToggle({ paused, onToggle }: FilmToggleProps) {
  return (
    <button
      type="button"
      className="film-toggle"
      aria-label={paused ? "Play background video" : "Pause background video"}
      onClick={onToggle}
    >
      {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    </button>
  );
}
