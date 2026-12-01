"use client";

import * as React from "react";
import { Play } from "lucide-react";

/**
 * The founder's vertical video. Nothing is downloaded but the poster until
 * play is pressed; then the browser's own controls take over. Captions are
 * part of the picture.
 */
export function FounderVideo({ src, poster, title, playLabel }: { src: string; poster: string; title: string; playLabel: string }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [started, setStarted] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  const play = () => {
    setStarted(true);
    const video = ref.current;
    if (!video) return;
    video.focus();
    // Refused autoplay is fine: the controls are showing by then.
    video.play().catch(() => undefined);
  };

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[24px] border border-[#111111] bg-[#111111] shadow-[0_28px_56px_-30px_rgba(17,17,17,0.6)]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={title}
        onError={() => setFailed(true)}
        className="absolute inset-0 size-full object-cover focus-visible:outline-none"
      />
      {started ? null : (
        <button
          type="button"
          onClick={play}
          aria-label={`${playLabel}: ${title}`}
          className="group absolute inset-0 grid place-items-center bg-black/10 transition-colors hover:bg-black/20 focus-visible:ring-4 focus-visible:ring-ember-500 focus-visible:outline-none focus-visible:ring-inset"
        >
          <span className="grid size-[72px] place-items-center rounded-full bg-ember-500 text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-105">
            <Play className="ml-1 size-7" fill="currentColor" aria-hidden />
          </span>
        </button>
      )}
      {failed ? (
        <p role="alert" className="absolute inset-x-4 bottom-4 rounded-xl bg-white px-3 py-2 text-center text-[13px] font-medium text-[#111111]">
          The video could not load. Check your connection and reload the page.
        </p>
      ) : null}
    </div>
  );
}
