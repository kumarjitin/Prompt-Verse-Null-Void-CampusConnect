# 🚀 CampusConnect — Team Null&Void

**An AI-assisted, vibe-coded campus event discovery platform built for the ISTE Prompt Verse competition.**

<p align="center">
  <a href="https://campusconnect-ecru-three.vercel.app/">
    <img src="https://img.shields.io/badge/🌐_Live_Demo-CampusConnect-blue?style=for-the-badge" />
  </a>
</p>

## 💡 About the Project

CampusConnect started as a vibe-coding experiment during **ISTE's Prompt Verse** competition. The idea was to take a concept, experiment with AI prompts, and turn it into a functional frontend experience.

Built as part of **Team Null&Void**, the project explores a centralized platform for discovering campus events, exploring event details, and managing demo registrations.

Rather than starting with a traditional development workflow, we experimented with AI-assisted development, prompt engineering, UI generation, and iterative refinement to bring the idea to life.

## ✨ Key Features

- 🎨 Moving-card homepage with animated event marquees.
- 🔍 Event discovery with category filters and search.
- 📅 Upcoming events and past event archive.
- 🖼️ Event gallery and poster-based browsing.
- 📋 Individual event detail pages.
- 📝 Frontend demo registration and My Events section.
- 💬 Anonymous feedback demonstration.
- 🌗 Dark and light themes.
- 📱 Responsive layouts and navigation.

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS, Custom CSS
- **Animations:** CSS Marquee Animations
- **Deployment:** Vercel
- **Development Approach:** AI-assisted development & Prompt Engineering

## 👥 Team Null&Void

- **Sameer** — Team Leader
- **Kumar Jitin** — Team Member

## ⚙️ Development Notes

The project currently focuses on the frontend experience. Event data, registrations, and feedback use local demonstration functionality. A production backend, authentication, database integration, and real-time features are part of the proposed roadmap, not implemented functionality.

## 🚀 Run Locally

```bash
git clone <repository-url>
cd CampusConnect
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🔗 Live Project

**[Explore CampusConnect](https://campusconnect-ecru-three.vercel.app/)**

---

*An experiment in turning prompts into products — learning, building, and exploring what AI-assisted development can make possible.* 🤖

A competition frontend inspired by the supplied moving-card homepage. Next.js App Router, React, TypeScript, Tailwind CSS (configured; custom CSS handles the reference styling), Framer Motion remains installed for future animations. The homepage now uses CSS-only horizontal marquee tracks, pauses on hover/focus or by button, and respects reduced-motion preferences.

## Run the Next.js frontend
Requires Node.js 20.9+ and npm with registry access. From this folder:

```sh
npm install
npm run dev
```

Visit http://localhost:3000. Production check: `npm run typecheck` and `npm run build`.

## Offline preview
The separate self-contained `CampusConnect_Preview.html` file can be opened directly in a browser with no setup. Alternatively, serve this project's public folder (`python3 -m http.server 8080 --directory public`) and visit `/preview.html`. The preview uses plain JS with the same data and styling, not a Next.js compiled build.

## Working frontend flows
- `/` moving event board; bottom Events and scroll-to-upcoming controls; upcoming, archive, gallery and about sections.
- `/events`, `/upcoming`, `/past`: upcoming/past/all tabs, category filters and search.
- `/event/[id]`: description, date, time, venue, demo seat count, share link.
- `/register/[id]`: local demo registration (only event ID stored, not form name/email); external flow is a preview, not an actual redirect to a partner.
- `/my-events`: local registered events with clear action.
- `/gallery`, `/about`, `/feedback/[id]`: sample archive and anonymous feedback demo (no feedback stored or published).
- Responsive navigation and layout.

All events, dates, venue assignments, attendance counts and posters are illustrative demo content, not confirmed college announcements. The hackathon image is cropped from the provided reference; other art is original SVG illustration. No actual campus gallery photographs are represented.

## Integration roadmap (not implemented)
1. Node/Express + MongoDB/Mongoose: Event, User, Club, Registration, Attendance, Certificate, Feedback collections; add authenticated API routes and server-side validation.
2. JWT session, college email verification with Resend, consent and role-based access; keep secrets in server-side environment variables.
3. Organizer dashboard, registration capacity enforcement, external registration URLs and attendance/certificates.
4. Cloudinary for authorized event media; Socket.IO for real-time updates with authenticated rooms.
5. AI-assisted recommendations, event creation/update drafts, poster/poll generation, feedback moderation with human review, and consent-based announcements.

The standalone preview was browser-tested. The Next.js source could not be installed/built in the isolated environment (registry access unavailable); run the production checks locally before deployment.

## V2 visual update
- Sideways continuous rows alternate directions. Hover, keyboard focus, touch or pause button interrupts motion; reduced-motion is respected.
- Dark black/navy theme and vibrant light mode, persisted in local storage.
- Representative Unsplash photo URLs in `public/photo.js` load online, and existing bundled artwork is the offline fallback. Downloads were blocked in the development environment; verify photo availability and usage rights before public deployment or replace with your own campus images. No image is represented as a real CampusConnect event.

## V3 — Poster discovery
- Independent staggered horizontal homepage lanes with different widths and starting offsets.
- Poster-first scrollable event catalog with navigation arrows, category/status filters and search.
- Wide event hero banner followed by event information and registration panel.
- Existing theme preference, local demo registration and anonymous feedback retained. Photos remain remote with bundled offline fallback artwork; no live backend is connected.

## V4 — Reference homepage recreation
- Updated the existing `Home` and home-only `Nav` variant in `app/campus.tsx`; the existing routes, event catalog, event details, registration, feedback and other pages are retained.
- `MarqueeRow` and `MarqueeCard` are reusable React components driven by `marqueeRows` in `public/data.js`. Each row contains two identical groups of four cards. The CSS translates the whole track by exactly 50% of its width; each group includes its trailing gap, so there is no seam. Rows 1 and 3 use reverse animation (left-to-right); row 2 uses normal animation (right-to-left). Independent negative delays stagger the rows. No JavaScript animation loop is required.
- Homepage-only styles live at the end of `app/globals.css`; standalone preview mirrors them in `public/preview.css` and `public/preview.js`. Home has pure black background in default dark mode and the existing light theme remains available.
- Added bundled WebP event illustrations cropped from the earlier AI-generated design mockup. These are illustrative, not real college photographs. No network is needed to display homepage artwork. Prize amounts are not invented; prizes are marked TBA in the sample competition cards.
- Browser-tested standalone preview: all three directions, identical group widths and loop boundaries, hover and global pause, local images, viewport width, light mode, mobile navigation, reduced motion, catalog filter/search and demo registration. Next.js dependency installation/production build remain unverified in this environment.

## V5: campus event archive and product roadmap

- `public/data.js`: 22 records (12 derived from user-provided event posters, 10 fictional concept events). Each record has `source: 'poster' | 'demo'`, organiser data and local artwork. Dates missing from the source remain unknown; the December esports poster year is inferred from the supplied context. Past listings do not establish verified attendance or completion.
- `public/art/`: crops of supplied campus event materials and previously generated illustrative art for fictional concepts. No old registration QR codes or coordinator contact lists are included. All displayed imagery is local. Review permission to publish third-party artwork and photos before public deployment.
- Each event detail has an About the club panel. Club profiles distinguish source-supported details from illustrative organisers; club-specific search links are included.
- The About page includes Team Null&Void (Sameer, leader; Kumar Jitin, member) and self-reported FLAREON/DRR experience. No unverified creator subscriber count is asserted.
- The homepage contains the previous three marquee rows, followed by the new Coming Soon marquee (eight planned capabilities), upcoming events, archive, gallery and About. Motion can be paused, and reduced-motion preferences are respected.
- Registration, feedback and My Events remain frontend demonstrations only. The backend, actual event capacity and event approvals are not verified.

Standalone preview: open `CampusConnect_Preview.html` directly. It has bundled images and no external network dependencies. Browser rendering and interactions were checked via Chromium `set_content`; full Next.js compilation requires installation of the dependencies from package.json. 
