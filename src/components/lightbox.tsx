"use client";
import { useRef, useState } from "react";
import { Icon } from "./icons";
export function ScreenshotLightbox({
  src,
  alt,
  priority = false,
  width = 1440,
  height = 1000,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  width?: number;
  height?: number;
}) {
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={trigger}
        className="screenshot-button"
        onClick={() => {
          setZoomed(window.matchMedia("(max-width: 959px)").matches);
          dialog.current?.showModal();
        }}
        aria-label={`Enlarge ${alt}`}
      >
        <img
          src={src}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
        <span className="screenshot-enlarge">
          <Icon name="expand" size={16} />
          <span>Enlarge</span>
        </span>
      </button>
      <dialog
        className="lightbox"
        ref={dialog}
        onClose={() => {
          setZoomed(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
        aria-label={alt}
      >
        <div className="lightbox-toolbar">
          <span>{alt}</span>
          <button className="zoom-toggle" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? "Fit to view" : "Actual size"}
          </button>
          <button
            className="icon-button"
            aria-label="Close screenshot"
            onClick={() => dialog.current?.close()}
            autoFocus
          >
            <Icon name="close" />
          </button>
        </div>
        <div
          className={zoomed ? "lightbox-image zoomed" : "lightbox-image"}
          tabIndex={0}
          role="region"
          aria-label="Screenshot preview"
        >
          <img src={src} width={width} height={height} alt={alt} />
        </div>
        <p>Actual RustWTM capture · Illustrative sample data{zoomed && " · Scroll to inspect"}</p>
      </dialog>
    </>
  );
}
