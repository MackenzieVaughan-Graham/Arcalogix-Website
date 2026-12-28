"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import shared from "../sim-project/sim-project.module.css";
import styles from "./axsuite.module.css";
import rooms from "./rooms.json";

const steps = [
  {
    workspace: "AxLayout", action: "Model", image: "model.svg",
    alt: "A dimensioned 16 by 10 metre plan highlights the five-metre glass wall of the meeting room",
    title: "Trace the existing space.",
    copy: "Start with a floor plan. Check the 16 m floor length, then place the walls, columns and doors. In the meeting room, a 5 m glass wall leaves a 1 m opening onto the work area.",
    detail: "Existing layout", result: "160 m² · 16 m × 10 m",
  },
  {
    workspace: "AxLayout", action: "Design", image: "design.webp",
    alt: "Two groups of six desks facing a row of enclosed offices",
    title: "Fit the team on the floor.",
    copy: "Save the existing conditions, then create a design iteration. Drag workstations from the catalog, align them in rows and try a different seating arrangement without losing the original.",
    detail: "Proposed layout", result: "12 open desks + 2 private offices",
  },
  {
    workspace: "AxVisual", action: "Walk", image: "walk.webp",
    alt: "A view from the lounge into the work area and glazed offices",
    title: "Walk the route to a desk.",
    copy: "Draw a walkthrough path from the lounge to the work area. Check the sightline between the desks and the glass offices at eye level before committing to the layout.",
    detail: "Walkthrough", result: "Lounge to open office",
  },
  {
    workspace: "AxEng", action: "Review", image: "engineering.webp",
    alt: "Exploded view of the blue supply duct and nine outlets above the office floor",
    title: "Check what runs overhead.",
    copy: "Isolate HVAC, electrical or plumbing layers alongside the layout. Here, the engineering team can see which air outlets would need review if a private office became a meeting room.",
    detail: "Coordination study", result: "HVAC layer · 9 air outlets",
  },
  {
    workspace: "AxDoc", action: "Export", image: "export.svg",
    alt: "Sheet A–101 highlights 12 open desks in a floor plan with a 32-seat schedule",
    title: "Give the team a plan to review.",
    copy: "Prepare a floor plan PDF from the selected iteration. The plan shows 12 open desks and two private workstations. The schedule also counts guest chairs, meeting seats and shared seating, bringing the total to 32.",
    detail: "Sample drawing", result: "A–101 · Furniture plan",
  },
];

type Step = typeof steps[number];

function Illustration({ step }: { step: Step }) {
  return <div className={styles.art}>
    <Image src={`/axsuite/tour/${step.image}`} alt={step.alt} fill unoptimized className={styles.model} />
    {step.action === "Design" && (
      <svg viewBox="0 0 660 440" aria-hidden="true">
        <g fill="none" stroke="#c7192a" strokeWidth="1.8">
          <path d="M219 299V230L159 170H101M423 218V138L474 87H540"/>
          <circle cx="219" cy="299" r="5" fill="white"/>
          <circle cx="423" cy="218" r="5" fill="white"/>
        </g>
        <rect x="43" y="153" rx="6" width="118" height="34" fill="#fff"/>
        <rect x="474" y="70" rx="6" width="118" height="34" fill="#fff"/>
        <text x="102" y="175" textAnchor="middle">6 desks</text>
        <text x="533" y="92" textAnchor="middle">6 desks</text>
      </svg>
    )}
    {step.action === "Walk" && (
      <svg viewBox="0 0 660 440" aria-hidden="true">
        <g transform="translate(18 317)">
          <rect width="154" height="105" rx="8" fill="white" fillOpacity=".93"/>
          <path d="M13 13H141V93H13ZM13 49H109V13M61 13V49M85 13V49M95 73V93" stroke="#61656b" strokeWidth="1.5" fill="none"/>
          <path d="M119 76L108 57H45" stroke="#c7192a" strokeWidth="3" fill="none"/>
          <circle cx="119" cy="76" r="4" fill="#c7192a"/>
          <path d="M37 57L49 50V64Z" fill="#c7192a"/>
        </g>
      </svg>
    )}
    {step.action === "Review" && (
      <svg viewBox="0 0 660 440" aria-hidden="true">
        <g fill="none" strokeWidth="1.6">
          <path d="M119 152v77M201 162v75M260 170v73M338 178v74M469 190v77" stroke="#908e8e" strokeDasharray="4 5"/>
          <path d="M202 122L155 56H76M425 119L472 56H581" stroke="#414a55"/>
          <circle cx="202" cy="122" r="4" fill="#fff" stroke="#414a55"/>
          <circle cx="425" cy="119" r="4" fill="#fff" stroke="#414a55"/>
        </g>
        <text x="76" y="46">Supply duct</text>
        <text x="581" y="46" textAnchor="end">Air outlet</text>
      </svg>
    )}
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
          <div className={styles.bar}><span><i className="red-dot" /> {selected.workspace.toUpperCase()}</span><span>STUDIO 04 / 0{active+1}</span></div>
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
    <dialog ref={dialog} className={`${styles.modal} ${styles.lightbox}`} aria-label="Studio 04 enlarged illustration"
      onClose={() => setExpanded(null)}>
      {expanded && <>
        <div className={styles.bar}>
          <span><i className="red-dot" /> {expanded.workspace.toUpperCase()} / {expanded.action.toUpperCase()}</span>
          <button type="button" aria-label="Close illustration" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className={styles.largeArt}><Illustration step={expanded} /></div>
        <a className={styles.published} href={`/axsuite/tour/${expanded.image}`} target="_blank" rel="noopener noreferrer">Open original image <span aria-hidden="true">→</span></a>
      </>}
    </dialog>
  </div>;
}

export function RoomExplorer() {
  const [room, setRoom] = useState(rooms[4]);
  return <div className={styles.explorer}>
    <div className={styles.map} role="group" aria-label="Select a space on the plan">
      <Image src="/axsuite/plan.webp" unoptimized fill alt="Office plan with six selectable zones" />
      {rooms.map(item => <button key={item.number} type="button" aria-label={item.name}
        style={{ left: item.x + "%", top: item.y + "%" }}
        aria-pressed={item.number === room.number}
        onClick={() => setRoom(item)}>{item.number}</button>)}
    </div>
    <div className={styles.reading} aria-live="polite" aria-atomic="true">
      <span>04-{room.number} / EXAMPLE READINGS</span>
      <h3>{room.name}</h3>
      <dl>
        <div><dt>Occupancy</dt><dd>{room.people} of {room.seats}</dd></div>
        <div><dt>Temperature</dt><dd>{room.temperature.toFixed(1)} °C</dd></div>
        <div><dt>Area</dt><dd>{room.area} m²</dd></div>
      </dl>
      <p>{room.note}</p>
    </div>
  </div>;
}
