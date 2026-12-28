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
5. Commit the changes to your existing GitHub repository, including both package files and public/axsuite. Review a Vercel preview before merging to production. Keep your existing Vercel contact settings. Never commit private credentials, node_modules or .next.

## Content and data

Studio 04 is a fictional office created for this website. Its read-only 3D preview, images, PDF and CSV are illustrative examples. They are independent of customer models and live sensors. The GLB includes Structure, Furniture and HVAC mesh groups. The local Studio 04 viewer fetches this GLB when opened if no published SIM is configured. If WebGL is unavailable the saved views still work.

- app/axsuite/page.tsx contains the page, downloads and quick start.
- app/axsuite/WorkspaceTour.tsx contains the workflow and room selector. The five new 3:2 illustrations live in public/axsuite/tour. Annotations in the component correspond to the Studio 04 illustrations.
- app/axsuite/rooms.json contains the example readings. If updating the example, keep the matching PDF, CSV and model in public/axsuite consistent.
- app/axsuite/OfficeViewer.tsx and scene.ts control the viewer.
- Request a demo uses the existing /api/contact handler. It stores the interest as AxSuite demo and uses the same sales notification configuration as the homepage. Check a test enquiry in your Vercel preview with the Supabase, Resend and optional Turnstile settings configured before launch.

## Published SIM and early loading

Keep the existing NEXT_PUBLIC_AXSUITE_EMBED_URL in your website's Vercel settings. To change it, copy the published HTTPS viewer link or iframe from Sharing → Embed SIM in AxSuite. Use only a public demonstration model and check its sharing duration. The model link is public. Never paste private credentials or an authoring session URL. Redeploy after changes.

For local testing, add NEXT_PUBLIC_AXSUITE_EMBED_URL= followed by the HTTPS viewer URL on a single line in .env.local alongside package.json. Restart the local server. The site uses the Studio 04 sample when the variable is empty or invalid. If a valid link expires, update the link and redeploy.

The root layout loads one eager iframe on first entry. This uses bandwidth on every entry page. During ordinary site navigation, Next.js keeps the same frame mounted and the AxSuite page displays it in the hero. A new tab or a full refresh creates a new viewer. A direct visit to /axsuite starts the model immediately. Loading time still depends on the embed server, model size and device.

To verify, open the homepage in a signed-out window and look for the iframe URL in the browser Network panel. Click AxSuite, then About Us, then AxSuite again. The iframe document should load once. The five illustrated Studio 04 tour views stay independent of the shared model.
