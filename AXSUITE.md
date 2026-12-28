# AxSuite website update

The Next.js page is at /axsuite. The AxSuite link is beside SIM Project in the shared header and in the main site footers.

## Install on Windows

1. Use the complete project in its own folder, or merge the update files into the existing repository. Keep the existing .git and .env.local files. Copy into the folder containing package.json, with app, components and public at that same level.
2. Open Command Prompt in that folder. Run both commands in order.

```cmd
npm ci
npm run dev
```

3. Open http://localhost:3000/axsuite or use the local port shown by Next.js. Choose Explore in 3D. Try the model layers and the numbered rooms, then open the sample files and quick start.
4. Stop the development server with Ctrl+C before running npm run build.
5. Commit the changes to your existing GitHub repository, including both package files and public/axsuite. Review a Vercel preview before merging to production. Keep your existing Vercel contact settings. Never commit private credentials, node_modules or .next.

## Content and data

Studio 04 is a fictional office created for this website. Its read-only 3D preview, images, PDF and CSV are illustrative examples. They are independent of customer models and live sensors. The GLB includes Structure, Furniture and HVAC mesh groups. The viewer fetches the model only when opened. If WebGL is unavailable the saved views still work.

- app/axsuite/page.tsx contains the page, downloads and quick start.
- app/axsuite/WorkspaceTour.tsx contains the workflow and room selector.
- app/axsuite/rooms.json contains the example readings. If updating the example, keep the matching PDF, CSV and model in public/axsuite consistent.
- app/axsuite/OfficeViewer.tsx and scene.ts control the viewer.
- Request a demo uses the existing /api/contact handler. It stores the interest as AxSuite demo and uses the same sales notification configuration as the homepage. Check a test enquiry in your Vercel preview with the Supabase, Resend and optional Turnstile settings configured before launch.

## Optional published SIM

For a second model, set NEXT_PUBLIC_AXSUITE_EMBED_URL to the full public HTTPS viewer URL from Embed SIM in Vercel and redeploy. Use the src URL only. Do not paste HTML. Anyone visiting the site can see the link. Use an approved public, read-only example, check it signed out and replace it before any share expiry. The Open published SIM button opens an iframe only on request. Leave the variable empty to keep Studio 04 alone.
