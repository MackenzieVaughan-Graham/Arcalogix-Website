"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import shared from "../sim-project/sim-project.module.css";
import styles from "./axsuite.module.css";
import rooms from "./rooms.json";

const steps = [
  {
    workspace: "AxLayout", action: "Model", image: "shell.webp",
    alt: "The glazed perimeter and internal partitions of Studio 04",
    title: "Trace the existing space.",
    copy: "Start with a floor plan. Check a known dimension, then place walls, columns and doors in plan view. Switch to 3D to see where full-height glass separates the meeting room from the desks.",
    detail: "Existing layout", result: "160 m² · 16 m × 10 m",
  },
  {
    workspace: "AxLayout", action: "Design", image: "studio.webp",
    alt: "Two groups of six desks facing a row of enclosed offices",
    title: "Fit the team on the floor.",
    copy: "Save the existing conditions, then create a design iteration. Drag workstations from the catalog, align them in rows and try a different seating arrangement without losing the original.",
    detail: "Proposed layout", result: "12 open desks + 2 private offices",
  },
  {
    workspace: "AxVisual", action: "Walk", image: "walkthrough.webp",
    alt: "A view from the lounge into the work area and glazed offices",
    title: "Walk the route to a desk.",
    copy: "Draw a walkthrough path from the lounge to the work area. Review the view at eye level to see what the timber screen hides and how much of the office is visible from the entrance.",
    detail: "Walkthrough", result: "Lounge to open office",
  },
  {
    workspace: "AxEng", action: "Review", image: "systems.webp",
    alt: "An illustrative supply duct layout over workstations and meeting spaces",
    title: "Check what runs overhead.",
    copy: "Isolate HVAC, electrical or plumbing layers alongside the layout. Here, the engineering team can see which air outlets would need review if a private office became a meeting room.",
    detail: "Coordination study", result: "HVAC layer · 9 air outlets",
  },
  {
    workspace: "AxDoc", action: "Export", image: "sheet.png",
    alt: "A sample plan sheet with a numbered furniture plan and space schedule",
    title: "Give the team a plan to review.",
    copy: "Prepare a floor plan PDF from the selected iteration. Review furniture quantities and tenant improvement items separately so the team can see what the fit-out adds to the existing space.",
    detail: "Sample drawing", result: "A–101 · Furniture plan",
  },
];

function Illustration({ step }: { step: typeof steps[number] }) {
  return <Image src={`/axsuite/${step.image}`} alt={step.alt} fill unoptimized
    className={step.workspace === "AxVisual" ? styles.interior : styles.model} />;
}

export function WorkspaceTour() {
  const [active, setActive] = useState(0);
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
              <div className={styles.inlineImage}><Illustration step={step} /></div>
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
          </div>
          <nav aria-label="Jump to a workflow step">
            {steps.map((step, index) => <a key={step.action} href={`#step-${index+1}`} aria-current={active===index ? "step" : undefined}>{step.action}</a>)}
          </nav>
        </div>
      </div>
    </div>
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
