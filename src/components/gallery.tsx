"use client";
import { useEffect, useRef, useState } from "react";
import type { GalleryScreen } from "@/data/gallery";
import { Icon } from "./icons";
import { ScreenshotLightbox } from "./lightbox";

export function Gallery({ screens }: { screens: GalleryScreen[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const item = screens[active];

  function select(index: number, focus = false) {
    const next = (index + screens.length) % screens.length;
    setActive(next);
    if (focus) tabs.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const list = tabs.current;
    const tab = list?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (!list || !tab) return;
    // The list also reappears when the mobile picker switches to desktop.
    function reveal(container: HTMLElement, button: HTMLElement) {
      const bottom = button.offsetTop + button.offsetHeight;
      if (button.offsetTop < container.scrollTop) container.scrollTop = button.offsetTop;
      else if (bottom > container.scrollTop + container.clientHeight)
        container.scrollTop = bottom - container.clientHeight;
    }
    reveal(list, tab);
    const observer = new ResizeObserver(() => reveal(list, tab));
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  function key(event: React.KeyboardEvent, index: number) {
    let next;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = index + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = screens.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next, true);
  }

  return (
    <div className="gallery">
      <div className="gallery-controls">
        <select
          aria-label="Choose a workspace"
          value={active}
          onChange={(event) => select(Number(event.target.value))}
        >
          {screens.map((screen, i) => (
            <option key={screen.id} value={i}>
              {screen.label}
            </option>
          ))}
        </select>
        <span className="mono" aria-live="polite">
          <span className="sr-only">{item.label} </span>
          {String(active + 1).padStart(2, "0")} / {screens.length}
        </span>
        <button aria-label="Previous screenshot" onClick={() => select(active - 1)}>
          <Icon name="arrow" size={18} />
        </button>
        <button aria-label="Next screenshot" onClick={() => select(active + 1)}>
          <Icon name="arrow" size={18} />
        </button>
      </div>
      <div
        className="gallery-tabs"
        ref={tabs}
        role="tablist"
        aria-orientation="vertical"
        aria-label="Explore RustWTM screens"
      >
        {screens.map((screen, i) => (
          <button
            key={screen.id}
            role="tab"
            id={`tab-${screen.id}`}
            aria-controls="screen-panel"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onKeyDown={(event) => key(event, i)}
            onClick={() => select(i)}
          >
            <span className={`resource-dot ${screen.color}`} />
            {screen.label}
          </button>
        ))}
      </div>
      <div id="screen-panel" role="tabpanel" aria-label={item.label}>
        <div className="gallery-media" key={item.id}>
          <ScreenshotLightbox
            src={item.file}
            alt={`RustWTM ${item.label} workspace with example data`}
            width={item.width}
            height={item.height}
          />
        </div>
      </div>
    </div>
  );
}
