import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import ScrollEnhancer from "@/components/ScrollEnhancer";
import { ContactButton } from "@/components/ContactProvider";
import OfficeViewer from "./OfficeViewer";
import { RoomExplorer, WorkspaceTour } from "./WorkspaceTour";
import sim from "../sim-project/sim-project.module.css";
import styles from "./axsuite.module.css";

const title = "AxSuite | Spatial modeling and design software by Arcalogix";
const description = "Explore a 3D workplace, review building systems and see how AxSuite connects floor plans, design iterations, documents and occupancy data.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

const files = [
  ["GLB", "Studio-04.glb", "3D office model", "Inspect the furniture, partitions and HVAC layout in a 3D viewer."],
  ["PDF", "Studio-04-plan.pdf", "Furniture plan", "Review sheet A–101 with a numbered plan and seat counts."],
  ["CSV", "Studio-04-spaces.csv", "Space schedule", "Compare areas, seating and example sensor readings in a spreadsheet."],
];

const guide = [
  ["Start a project", "Create a project with the building address and floor. Add a PDF or image of your floor plan, choose metric or imperial units and check the scale against a known wall length."],
  ["Build the shell in AxLayout", "Choose Plan view. Press W for a wall, click its start and end points, then press Esc to finish. Select the wall to edit its height, thickness and material. Place doors on the walls and switch to 3D to check the result."],
  ["Try a different layout", "Save the existing layout as your as-built reference. Create a named design iteration, open Catalog and drag a workstation onto the floor. On a tablet, press and drag with a finger or pen. Select the workstation to move or rotate it."],
  ["Create an AxVisual walkthrough", "Switch to AxVisual, choose the walkthrough tool and draw a path through the space. Save the path, then play it back to check sightlines and the route between rooms."],
  ["Review engineering layers", "Open Layers and find AxEng. Show HVAC, electrical or plumbing one at a time. Compare the available systems with the proposed partitions and flag changes for the project engineer."],
  ["Prepare a PDF in AxDoc", "Open the design iteration you want to share. Switch to AxDoc, choose Create documents and select the floor plan. Check the floor, units and visible layers before exporting the PDF."],
  ["Connect devices to spaces", "In AxLayout, choose the IoT device library from Catalog and place the device in the correct room. For connected projects, work with your integration team to match the device ID to its data source and verify the readings against the room."],
];

export default function AxSuitePage() {
  return <>
    <SiteHeader />
    <main className={sim.page} id="main-content">
      <section className={`${sim.hero} ${styles.hero}`} aria-labelledby="suite-title">
        <div className={`page-shell ${styles.heroGrid}`}>
          <div className={`${sim.heroCopy} ${styles.copy}`}>
            <p className="eyebrow"><span className="red-dot" /> AXSUITE / SOFTWARE</p>
            <h1 id="suite-title">Design a space.<br /><span>See it work.</span></h1>
            <p className={sim.heroLead}>AxSuite brings design, engineering and space management into one Spatial Intelligence Model (SIM). Try a layout, review the building systems and see how people use each room.</p>
            <div className={sim.heroActions}>
              <a className="button button-primary button-large" href="#workflow">Explore AxSuite</a>
              <a className="button button-secondary button-large" href="#guide">Get started</a>
            </div>
          </div>
          <OfficeViewer />
        </div>
      </section>

      <section id="workflow" className={styles.workflow} aria-labelledby="workflow-title">
        <div className={`page-shell ${sim.scrollIntro}`} data-scroll-reveal>
          <p className="eyebrow">01 / THE WORKSPACES</p>
          <div>
            <h2 id="workflow-title">One office.<br /><span>Four workspaces.</span></h2>
            <p>Can a team of 14 fit here and still have room to meet? Follow Studio 04 from its first walls to a plan the team can review.</p>
          </div>
        </div>
        <WorkspaceTour />
      </section>

      <section className={styles.operations} aria-labelledby="operations-title">
        <div className="page-shell">
          <div className={sim.scrollIntro} data-scroll-reveal>
            <p className="eyebrow">02 / IoT + SPACE MANAGEMENT</p>
            <div>
              <h2 id="operations-title">How is each room<br /><span>being used?</span></h2>
              <p>Arcalogix can link sensor readings to model locations through AWS IoT Core. Select a numbered space to compare its planned seating with an example occupancy snapshot.</p>
            </div>
          </div>
          <RoomExplorer />
          <div className={styles.note}>
            <p>Studio 04 uses simulated readings. Live data requires a configured device connection.</p>
            <ContactButton className={sim.textLink} interest="Digital twins and IoT">Discuss IoT integration <span aria-hidden="true">↗︎</span></ContactButton>
          </div>
        </div>
      </section>

      <section id="files" className={`page-shell ${styles.split}`} aria-labelledby="files-title">
        <div className="section-heading" data-scroll-reveal>
          <p className="eyebrow">03 / SAMPLE PROJECT FILES</p>
          <h2 id="files-title">Take a closer look<br /><span>at Studio 04.</span></h2>
          <p className="section-lede">Download the sample files to compare the 3D layout with the plan and room data.</p>
        </div>
        <div className={styles.files} data-scroll-reveal>
          {files.map(([type, file, label, summary]) => <a key={file} href={`/axsuite/${file}`} download>
            <span>{type}</span>
            <div><strong>{label}</strong><p>{summary}</p></div>
            <svg aria-label="Download" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M12 3v13m-6-6 6 6 6-6M4 17v4h16v-4"/></svg>
          </a>)}
        </div>
      </section>

      <section id="guide" className={styles.guide} aria-labelledby="guide-title">
        <div className={`page-shell ${styles.split}`}>
          <div className="section-heading" data-scroll-reveal>
            <p className="eyebrow">04 / QUICK START</p>
            <h2 id="guide-title">Your first project<br /><span>in AxSuite.</span></h2>
            <p className="section-lede">Use these steps in your AxSuite workspace. The sample viewer above is read-only.</p>
            <div className={sim.heroActions}>
              <ContactButton interest="AxSuite demo" className="button button-primary button-large">Request a demo</ContactButton>
              <a className="button button-secondary button-large" href="#files">Sample files ↑</a>
            </div>
          </div>
          <div className={styles.steps}>
            {guide.map(([label, copy], index) =>
              <details key={label} open={index === 0} data-scroll-reveal>
                <summary><span>0{index + 1}</span>{label}<i aria-hidden="true" /></summary>
                <p>{copy}</p>
              </details>)}
          </div>
        </div>
      </section>
      <ScrollEnhancer />
    </main>
      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <div className="footer-top">
            <Link href="/" aria-label="Arcalogix home"><Image src="/images/arcalogix-logo.webp" alt="Arcalogix" width={149} height={38} /></Link>
            <p>One spatial intelligence platform. Every space, one strategy.</p>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Arcalogix. All rights reserved.</span>
            <div>
              <Link href="/#value">Why Arcalogix</Link>
              <Link href="/#platform">Platform</Link>
              <Link href="/#ecosystem">Who it connects</Link>
              <Link href="/#services">Services</Link>
              <Link href="/sim-project">View a SIM Project</Link>
              <Link href="/axsuite">AxSuite</Link>
              <Link href="/about">About Us</Link>
              <a href="mailto:sales@arcalogix.com">Contact</a>
              <Link href="/privacy">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
  </>;
}
