"use client";

import { useState } from "react";
import type { GalleryScreen } from "@/data/gallery";
import { Icon } from "./icons";
import { ScreenshotLightbox } from "./lightbox";

export function ProductPreview({ screens }: { screens: GalleryScreen[] }) {
  const [active, setActive] = useState(0);
  const item = screens[active];
  return (
    <div className="hero-product">
      <div className="preview-controls" role="group" aria-label="App previews">
        {screens.map((screen, index) => (
          <button key={screen.id} aria-pressed={index === active} onClick={() => setActive(index)}>
            <Icon
              name={
                screen.id === "governor" ? "shield" : screen.id === "processes" ? "cpu" : "activity"
              }
              size={17}
            />
            {screen.label}
          </button>
        ))}
        <span>Example data</span>
      </div>
      <ScreenshotLightbox
        src={item.file}
        alt={`RustWTM ${item.label} workspace with example data`}
        width={item.width}
        height={item.height}
        priority
      />
    </div>
  );
}
