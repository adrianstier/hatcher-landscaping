"use client";
import { useState } from "react";
export function ProjectVideo({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  return playing ? (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
      className="aspect-video w-full bg-navy"
    />
  ) : (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="aspect-video w-full bg-navy text-white flex flex-col items-center justify-center gap-5 px-8 text-center"
      aria-label={`Play ${title}`}
    >
      <span
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full border border-sand text-2xl"
      >
        ▷
      </span>
      <span className="font-display text-2xl">Before & after</span>
      <span className="text-xs tracking-wide">Play project film</span>
    </button>
  );
}
