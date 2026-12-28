"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SIMSlot, embedUrl } from "@/components/SiteSIM";
import styles from "./axsuite.module.css";


const views = [
  { id: "office", name: "Furnished", alt: "Furnished view of the full office floor" },
  { id: "shell", name: "Shell", alt: "Exterior walls, glazing, core and columns" },
  { id: "systems", name: "HVAC", alt: "Duct routes above the desks" },
  { id: "plan", name: "Plan", alt: "The office SIM seen from directly above" },
] as const;

export type View = typeof views[number]["id"];

export default function OfficeViewer() {
  const url = embedUrl;
  if (!url) return <SavedViews />;

  return (
    <div className={`${styles.viewer} ${styles.embedded}`}>
      <div className={styles.bar}>
        <span><i className="red-dot" /> AXSUITE / INTERACTIVE SIM</span>
      </div>
      <SIMSlot />
      <a className={styles.published} href={url} rel="noopener noreferrer" target="_blank">
        Open full model ↗︎
      </a>
    </div>
  );
}

function SavedViews() {
  const [view, setView] = useState<View>("office");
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
      <span><i className="red-dot" /> OFFICE SIM / SAVED VIEWS</span>
      <span>REV 177</span>
    </div>
    <button className={styles.poster} type="button" onClick={() => setOpen(true)} aria-label="Enlarge the office SIM view" aria-haspopup="dialog">
      <Image src={`/sim177/${view}.webp`} key={view} alt={views.find(item => item.id === view)?.alt || ""} priority unoptimized fill />
      <span>Enlarge view <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" /></svg></span>
    </button>
    {picker}
    <dialog className={styles.modal} ref={dialog} aria-label="AxSuite model viewer" onClose={() => setOpen(false)}>
      <div className={styles.bar}>
        <span><i className="red-dot" /> OFFICE SIM / SAVED VIEWS</span>
        <button onClick={() => dialog.current?.close()} aria-label="Close model">×</button>
      </div>
      {open && <><div className={styles.canvas}><Image src={`/sim177/${view}.webp`} alt={views.find(item => item.id === view)?.alt || ""} fill unoptimized /></div>{picker}</>}
    </dialog>
  </div>;
}
