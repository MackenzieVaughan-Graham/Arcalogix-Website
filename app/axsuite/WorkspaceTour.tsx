"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import shared from "../sim-project/sim-project.module.css";
import styles from "./axsuite.module.css";
import rooms from "./rooms.json";

const steps = [
  {
    workspace: "AxLayout", action: "Model", image: "dimensions.webp",
    alt: "Floor plan derived from the SIM with full spans of 53.38 m by 29.52 m and partitions marked in red",
    title: "Check the floor plan.",
    copy: "Start with the building outline. Check the overall dimensions, then trace the elevator cores and columns. Here, the recess along the lower edge separates two wings of the floor.",
    detail: "Overall spans", result: "53.38 m × 29.52 m",
  },
  {
    workspace: "AxLayout", action: "Design", image: "detail.webp",
    alt: "Close view of the office showing groups of workstations between the columns and perimeter windows",
    title: "Fit the team around the columns.",
    copy: "Create a design iteration and drag workstations from the catalog. Compare the four-desk clusters with the smaller pairs by the windows. Check how each arrangement affects the aisle.",
    detail: "Design review", result: "Desk groups and circulation",
  },
  {
    workspace: "AxVisual", action: "Walk", image: "walk.webp",
    alt: "Eye-level view down the aisle between the window desks and the central workstations",
    title: "Walk the aisle at eye level.",
    copy: "Draw a path between the two rows of workstations. Play it back to see where columns interrupt the view and how much of the next desk you can see over the screens.",
    detail: "Walkthrough", result: "Window-side aisle",
  },
  {
    workspace: "AxEng", action: "Review", image: "systems.webp",
    alt: "Blue duct runs and orange branches above the furnished floor with the ceiling hidden",
    title: "Check what runs overhead.",
    copy: "Hide the ceiling and keep the furniture visible. Follow the duct branches over the desks and meeting areas to see where a new partition might affect air distribution.",
    detail: "Engineering review", result: "Overhead systems and layout",
  },
  {
    workspace: "AxDoc", action: "Export", image: "export.webp",
    alt: "Sheet A–101 with six numbered example zones on the furnished office plan",
    title: "Share a plan the team can use.",
    copy: "Choose the furnished view and prepare a PDF for review. The six markers on this sample sheet match the interactive plan below, so everyone can refer to the same locations.",
    detail: "Sample drawing", result: "A–101 · Furniture plan",
  },
];

type Step = typeof steps[number];

function Illustration({ step }: { step: Step }) {
  return <div className={styles.art}>
    <Image src={`/sim177/${step.image}`} alt={step.alt} fill unoptimized className={styles.model} />
  </div>;
}

function ExpandImage({ step, onOpen }: { step: Step; onOpen: () => void }) {
  return <button type="button" className={styles.expand} onClick={onOpen}
    aria-haspopup="dialog" aria-label={`Enlarge ${step.workspace} ${step.action.toLowerCase()} view`}>
    <span><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M2 8V2h6M12 2h6v6m0 4v6h-6M8 18H2v-6" />
    </svg></span>
  </button>;
}

export function WorkspaceTour() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<Step | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [expanded]);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const items = Array.from(track.current!.querySelectorAll("article"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height"));
      const line = (window.innerHeight + header) / 2;
      const index = items.findIndex(item => item.getBoundingClientRect().bottom > line);
      setActive(index === -1 ? items.length - 1 : index);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const selected = steps[active];
  return <div className={styles.stage}>
    <div className={`page-shell ${styles.story}`}>
      <div ref={track} className={styles.track}>
        {steps.map((step, index) => (
          <article key={step.action} id={`step-${index + 1}`} aria-current={active === index ? "step" : undefined}>
            <div className={`${shared.storyCard} ${styles.card}`} data-scroll-reveal>
              <div className={shared.storyCardMeta}><span>0{index+1} / {step.workspace.toUpperCase()}</span><strong>{step.action.toUpperCase()}</strong></div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <div className={styles.inlineImage}>
                <Illustration step={step} />
                <ExpandImage step={step} onOpen={() => setExpanded(step)} />
              </div>
              <div className={shared.storyDeliverable}><small>{step.detail.toUpperCase()}</small><strong>{step.result}</strong></div>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.sticky}>
        <div className={styles.word} key={selected.action} aria-hidden="true">{selected.action.toUpperCase()}</div>
        <div className={styles.frame}>
          <div className={styles.bar}><span><i className="red-dot" /> {selected.workspace.toUpperCase()}</span><span>OFFICE SIM / 0{active+1}</span></div>
          <div className={styles.stack}>
            {steps.map((step, index) => <div key={step.action} aria-hidden={index !== active}>
              <Illustration step={step} />
            </div>)}
            <ExpandImage step={selected} onOpen={() => setExpanded(selected)} />
          </div>
          <nav aria-label="Jump to a workflow step">
            {steps.map((step, index) => <a key={step.action} href={`#step-${index+1}`} aria-current={active===index ? "step" : undefined}>{step.action}</a>)}
          </nav>
        </div>
      </div>
    </div>
    <dialog ref={dialog} className={`${styles.modal} ${styles.lightbox}`} aria-label="Office SIM enlarged view"
      onClose={() => setExpanded(null)}>
      {expanded && <>
        <div className={styles.bar}>
          <span><i className="red-dot" /> {expanded.workspace.toUpperCase()} / {expanded.action.toUpperCase()}</span>
          <button type="button" aria-label="Close illustration" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className={styles.largeArt}><Illustration step={expanded} /></div>
        <a className={styles.published} href={`/sim177/${expanded.image}`} target="_blank" rel="noopener noreferrer">Open original image <span aria-hidden="true">→</span></a>
      </>}
    </dialog>
  </div>;
}

export function RoomExplorer() {
  const [room, setRoom] = useState(rooms[4]);
  return <div className={styles.explorer}>
    <div className={styles.map} role="group" aria-label="Select a space on the plan">
      <Image src="/sim177/plan.webp" unoptimized fill alt="Office plan with six selectable zones" />
      {rooms.map(item => <button key={item.number} type="button" aria-label={item.name}
        style={{ left: item.x + "%", top: item.y + "%" }}
        aria-pressed={item.number === room.number}
        onClick={() => setRoom(item)}>{item.number}</button>)}
    </div>
    <div className={styles.reading} aria-live="polite" aria-atomic="true">
      <span>Z-{room.number} / EXAMPLE READINGS</span>
      <h3>{room.name}</h3>
      <dl>
        <div><dt>Occupancy</dt><dd>{room.people} people</dd></div>
        <div><dt>Temperature</dt><dd>{room.temperature.toFixed(1)} °C</dd></div>
        <div><dt>Relative humidity</dt><dd>{room.humidity}%</dd></div>
      </dl>
      <p>{room.note}</p>
    </div>
  </div>;
}
