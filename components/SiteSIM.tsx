"use client";

import { createContext, useContext, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { usePathname } from "next/navigation";

// Use the read-only link or iframe from AxSuite Sharing > Embed SIM.
// Only extract the HTTPS URL. Never inject the supplied HTML into the page.
function publishedModel(value?: string) {
  const input = value?.trim();
  if (!input) return null;
  const source = /^<iframe\b/i.test(input)
    ? input.match(/\ssrc\s*=\s*(["'])(.*?)\1/i)?.[2]
    : input;
  if (!source || !/^https:\/\//i.test(source) || /[\s<>"`]/.test(source)) return null;
  try {
    const url = new URL(source.replace(/&amp;/gi, "&"));
    return url.username || url.password ? null : url.href;
  } catch {
    return null;
  }
}

export const embedUrl = publishedModel(process.env.NEXT_PUBLIC_AXSUITE_EMBED_URL);
const SIMContext = createContext<RefObject<HTMLIFrameElement | null> | null>(null);
const frameHeight = "clamp(340px, 58svh, 660px)";

// Mount the actual viewer once in the root layout. Reparenting a cross-origin
// iframe on route changes would discard the loaded model and camera position.
export function SiteSIM({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLIFrameElement>(null);
  return (
    <SIMContext.Provider value={frame}>
      {embedUrl && <iframe
        ref={frame}
        src={embedUrl}
        title="Interactive AxSuite spatial intelligence model"
        loading="eager"
        allow="fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        tabIndex={-1}
        inert
        style={{
          position: "absolute", top: 0, left: 0, zIndex: 3,
          width: "min(100%, 720px)", height: frameHeight,
          visibility: "hidden", pointerEvents: "none",
          border: 0, background: "#f5f5f6", overflowAnchor: "none",
        }}
      />}
      {children}
    </SIMContext.Provider>
  );
}

// The slot reserves the viewer's exact space in the hero. Use page coordinates
// so the iframe scrolls normally without a scroll listener or a second request.
export function SIMSlot() {
  const frame = useContext(SIMContext);
  const slot = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const element = slot.current;
    const viewer = frame?.current;
    if (!element || !viewer || pathname !== "/axsuite") return;

    const place = () => {
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      Object.assign(viewer.style, {
        left: rect.left + window.scrollX + "px",
        top: rect.top + window.scrollY + "px",
        width: rect.width + "px",
        height: rect.height + "px",
        visibility: "visible",
        pointerEvents: "auto",
      });
      viewer.inert = false;
      viewer.tabIndex = 0;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    observer.observe(document.documentElement);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
      observer.disconnect();
      viewer.inert = true;
      viewer.tabIndex = -1;
      Object.assign(viewer.style, {
        visibility: "hidden", pointerEvents: "none", left: "0", top: "0",
        width: "min(100%, 720px)", height: frameHeight,
      });
    };
  }, [frame, pathname]);

  return <div ref={slot} data-sim-slot="" style={{ height: frameHeight, background: "#f5f5f6" }} />;
}
