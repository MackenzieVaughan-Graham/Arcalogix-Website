# AxSuite website update

The Next.js page is at /axsuite. The AxSuite link is beside SIM Project in the shared header and in the main site footers.

## Install on Windows

1. Use the complete project in its own folder, or merge the update files into the existing repository. Keep the existing .git and .env.local files. Copy into the folder containing package.json, with app, components and public at that same level.
2. Open Command Prompt in that folder. Run both commands in order.

```cmd
npm ci
npm run dev
```

3. Open http://localhost:3000/axsuite or use the local port shown by Next.js. Select any tour image to enlarge it. Try the room selector, sample files and quick start.
4. Stop the development server with Ctrl+C before running npm run build.
5. Commit the changes to your existing GitHub repository, including public/sim177. Review a Vercel preview before merging to production. Keep your existing Vercel contact settings. Never commit private credentials, node_modules or .next.

## Office SIM imagery

The homepage, SIM Project and AxSuite use new views based on the read-only model published on arcalogix.com/axsuite, revision 177. All 28 model parts were used. Materials, lighting and system colors are presentation choices. The floor spans of 53.38 m and 29.52 m come from the bounds of the slab. The floor has recesses, so multiplying those spans would overstate the area. The drawings are examples for discussion.

- public/sim177 contains the model views, sample PDF and CSV. No raw model or share credentials are included. The WebP download replaces the fictional GLB. The original homepage video has been replaced with gentle movement over a rendered view of the actual aisle. Reduced motion preferences are respected.
- app/axsuite/WorkspaceTour.tsx controls the five linked views. Show the floor plan, desk layout, interior, services and PDF preview in that order. The PDF and CSV use the same six example locations as the plan.
- app/axsuite/rooms.json contains illustrative labels and readings. The plan uses a 56 m by 32 m viewport centered on x = -0.27 and z = -2.75. Pin coordinates are percentages from its top left. These pins do not indicate installed sensors or real analytics.
- The underlying viewer follows your existing public embed configuration. All exported images and documents are static. If you change the model or retire its share link, review these files separately. They remain public until removed from the website.
- app/axsuite/OfficeViewer.tsx shows a gallery of four saved views when no public link is set. The previous Studio 04 assets under public/axsuite are unused. The update ZIP does not delete existing files. Remove the previous demo folder if you no longer need its old downloads.
- Sales forms and email settings are unchanged.

## Published SIM and early loading

Keep the existing NEXT_PUBLIC_AXSUITE_EMBED_URL in your website's Vercel settings. To change it, copy the published HTTPS viewer link or iframe from Sharing → Embed SIM in AxSuite. Use only a public demonstration model and check its sharing duration. The model link is public. Never paste private credentials or an authoring session URL. Redeploy after changes.

For local testing, add NEXT_PUBLIC_AXSUITE_EMBED_URL= followed by the HTTPS viewer URL on a single line in .env.local alongside package.json. Restart the local server. The site uses saved office views when the variable is empty or invalid. If a valid link expires, update the link and redeploy.

The root layout loads one eager iframe on first entry. This uses bandwidth on every entry page. During ordinary site navigation, Next.js keeps the same frame mounted and the AxSuite page displays it in the hero. A new tab or a full refresh creates a new viewer. A direct visit to /axsuite starts the model immediately. Loading time still depends on the embed server, model size and device.

To verify, open the homepage in a signed-out window and look for the iframe URL in the browser Network panel. Click AxSuite, then About Us, then AxSuite again. The iframe document should load once. Check the five images and their enlarged views against the published model.
