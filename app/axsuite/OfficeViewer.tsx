"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./axsuite.module.css";
import type { SceneControls } from "./scene";

const views = [
  { id: "studio", name: "Furnished", alt: "Studio 04 with two banks of desks, a meeting room, private offices and a lounge" },
  { id: "shell", name: "Shell", alt: "The same studio with partitions and glass walls exposed" },
  { id: "systems", name: "HVAC", alt: "A blue duct route and air outlets above the work areas" },
  { id: "plan", name: "Plan", alt: "Studio 04 seen from directly above" },
] as const;

export type View = typeof views[number]["id"];

// Use the read-only link or iframe from AxSuite Settings > Embed SIM.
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

export default function OfficeViewer() {
  const url = publishedModel(process.env.NEXT_PUBLIC_AXSUITE_EMBED_URL);
  if (!url) return <StudioViewer />;

  return (
    <div className={styles.viewer}>
      <div className={styles.bar}>
        <span><i className="red-dot" /> AXSUITE / INTERACTIVE SIM</span>
      </div>
      <iframe
        title="Interactive AxSuite spatial intelligence model"
        src={url}
        allowFullScreen
        allow="fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        style={{
          display: "block",
          width: "100%",
          height: "clamp(340px, 58svh, 660px)",
          border: 0,
          background: "#f5f5f6",
          overflowAnchor: "none",
        }}
      />
      <a className={styles.published} href={url} rel="noopener noreferrer" target="_blank">
        Open full model ↗︎
      </a>
    </div>
  );
}

function ModelCanvas({ view }: { view: View }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<SceneControls | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const current = useRef(view);
  useEffect(() => {
    current.current = view;
    scene.current?.switchView(view);
  }, [view]);

  useEffect(() => {
    const controller = new AbortController();
    const fallback = () => { if (!controller.signal.aborted) setStatus("fallback"); };
    const el = canvas.current!;
    el.addEventListener("webglcontextlost", fallback);
    import("./scene").then(async ({ createScene }) => {
      if (controller.signal.aborted) return;
      const model = await createScene(el, controller.signal);
      if (controller.signal.aborted) return model.dispose();
      scene.current = model;
      model.switchView(current.current);
      setStatus("ready");
    }).catch(fallback);
    return () => {
      controller.abort();
      el.removeEventListener("webglcontextlost", fallback);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return <>
    <div className={styles.canvas}>
      <canvas ref={canvas} aria-label="Three-dimensional office model. Drag to rotate or use the controls below." />
      {status !== "ready" && <Image src={`/axsuite/${view}.webp`} unoptimized fill alt={views.find(item => item.id === view)?.alt || ""} />}
    </div>
    <div className={styles.tools}>
      {status === "ready" ? <>
        <span>{view === "plan" ? "Drag to pan" : "Drag to rotate"} · Pinch or scroll to zoom</span>
        <div>
          {view !== "plan" && <>
            <button aria-label="Rotate left" onClick={() => scene.current?.rotate(-1)}>↶</button>
            <button aria-label="Rotate right" onClick={() => scene.current?.rotate(1)}>↷</button>
          </>}
          <button aria-label="Zoom out" onClick={() => scene.current?.zoom(.83)}>−</button>
          <button aria-label="Zoom in" onClick={() => scene.current?.zoom(1.2)}>+</button>
          <button onClick={() => scene.current?.reset()}>Reset</button>
        </div>
      </> : <span role="status">{status === "loading" ? "Loading 3D model…" : "3D unavailable here. Use the four saved views below."}</span>}
    </div>
  </>;
}

function StudioViewer() {
  const [view, setView] = useState<View>("studio");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const picker = <div className={styles.picker} role="group" aria-label="Model views">
    {views.map(item => <button type="button" key={item.id} aria-pressed={view === item.id}
      onClick={() => setView(item.id)}>{item.name}</button>)}
  </div>;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  return <div className={styles.viewer}>
    <div className={styles.bar}>
      <span><i className="red-dot" /> STUDIO 04 / SAMPLE MODEL</span>
      <span>160 M²</span>
    </div>
    <button className={styles.poster} type="button" onClick={() => setOpen(true)} aria-label="Explore Studio 04 in 3D" aria-haspopup="dialog">
      <Image src={`/axsuite/${view}.webp`} key={view} alt={views.find(item => item.id === view)?.alt || ""} priority unoptimized fill />
      <span>Explore in 3D <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" /></svg></span>
    </button>
    {picker}
    <dialog className={styles.modal} ref={dialog} aria-label="AxSuite model viewer" onClose={() => setOpen(false)}>
      <div className={styles.bar}>
        <span><i className="red-dot" /> STUDIO 04 / SAMPLE MODEL</span>
        <button onClick={() => dialog.current?.close()} aria-label="Close model">×</button>
      </div>
      {open && <><ModelCanvas view={view} />{picker}</>}
    </dialog>
  </div>;
}
