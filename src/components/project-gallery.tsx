"use client";
import Image from "next/image";
import { describeImage } from "@/lib/media";
import { useRef, useState } from "react";
export function ProjectGallery({
  images,
  name,
  alt,
}: {
  images: string[];
  name: string;
  alt: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  if (!images.length) return null;
  return (
    <>
      <button
        type="button"
        className="project-hero shell block cursor-zoom-in"
        aria-label={`View photos of ${name}`}
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        <Image
          src={images[0]}
          alt={describeImage(images[0], alt)}
          fill
          priority
          sizes="90vw"
        />
        <span className="image-open" aria-hidden="true">
          +
        </span>
      </button>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-label={`${name} photo gallery`}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            setIndex((i) => (i + 1) % images.length);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            setIndex((i) => (i - 1 + images.length) % images.length);
          }
        }}
      >
        <div className="gallery-toolbar">
          <p>{name}</p>
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            Close ×
          </button>
        </div>
        <div className="gallery-full-image">
          <Image
            src={images[index]}
            alt={describeImage(
              images[index],
              `${name}, photograph ${index + 1}`,
            )}
            fill
            sizes="92vw"
            className="object-contain"
          />
        </div>
        <div className="gallery-toolbar">
          <button
            type="button"
            disabled={images.length < 2}
            onClick={() =>
              setIndex((i) => (i - 1 + images.length) % images.length)
            }
          >
            ← Previous
          </button>
          <p aria-live="polite">
            {index + 1} / {images.length}
          </p>
          <button
            type="button"
            disabled={images.length < 2}
            onClick={() => setIndex((i) => (i + 1) % images.length)}
          >
            Next →
          </button>
        </div>
      </dialog>
    </>
  );
}
