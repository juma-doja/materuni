# MATERUNI — GLOBAL DIGITAL IDENTITY

## Project Roadmap

## Live Delivery Checklist

This checklist is the working source of truth. Work proceeds in order. A box is checked only after the item is complete and reviewed; writing code alone does not count as completion.

Status key: `[x]` complete and reviewed · `[ ]` not complete · `IN PROGRESS` actively being worked on · `WAITING` requires an asset, decision, or outside service.

### Phase 0 — Preserve and inventory

- [x] Read the current project structure and identify the Next.js frontend.
- [x] Record the existing Git state before rebranding; preserve the user's existing edits and untracked work.
- [x] Confirm that the former backend is already absent from disk; do not rewrite or remove its recorded Git deletions.
- [ ] Finish an item-by-item inventory of old routes, components, dependencies, environment files, and public assets.
- [ ] Agree which legacy frontend routes and files will be retained, archived, or removed.

### Phase 1 — Discovery and local validation

- [ ] Confirm the public name and geographic description with local reviewers.
- [ ] Verify Waterfalls facts, visitor guidance, location, spellings, and sources.
- [ ] Identify local reviewers for Swahili and English copy.
- [ ] Confirm permissions and usage scope for every original photo, video, and identifiable person.
- [ ] Review audience needs and agree what the first release must answer.

### Phase 2 — Brand and art direction

- [ ] Agree on the Materuni name, positioning, voice, and visual identity.
- [ ] Review the proposed forest, water, coffee, and mist palette against real media and accessible contrast.
- [ ] Approve typography, logo, graphic marks, photo direction, and page composition.
- [ ] Define a motion language: cinematic entry, section transitions, map movement, hover and press states, and reduced-motion behavior.
- [ ] Confirm that the result feels distinct from ordinary tourism templates and the supplied Horizona/Northloft references.

### Phase 3 — Experience design

- [ ] Design and review the desktop homepage composition.
- [ ] Design and review the phone and tablet compositions.
- [ ] Design the Waterfalls story and visit-planning flow.
- [x] Build a real interactive Materuni map prototype with OpenFreeMap vector tiles and OpenStreetMap attribution.
- [ ] Confirm map coverage, service terms, and launch suitability; test fallback behavior if map tiles or workers fail.
- [ ] Choreograph the visual transitions between waterfall, forest, place context, stories, and map.
- [ ] Review the full experience at target screen sizes before calling the design approved.

### Phase 4 — Content and technical setup

- [x] Document the optional media drop-in location in `public/media/README.md` and use the supplied assets already in `public/`.
- [x] Add two locally stored Materuni Waterfalls photographs and keep their media-use notes outside the site interface.
- [x] Receive and inventory the owner's additional photographs and video clips in `public/`.
- [x] Confirm with the owner that the supplied assets belong to them and are approved for use in this project.
- [ ] Check consent for identifiable people and remove or address embedded third-party social marks before public launch.
- [ ] Decide the launch content workflow and whether an editor-facing CMS is needed.
- [ ] Confirm final map and media hosting choices, domain, analytics, and production configuration.
- [ ] Remove or update obsolete PATANA branding and flows only after their files are inventoried and the intended cleanup is confirmed.

### Phase 5 — Build the first public release

- [x] Replace the old landing-page presentation with an initial Materuni homepage draft.
- [x] Add initial Materuni metadata, title, description, and site icon.
- [x] Add a first visual system, responsive layout, five-part story selector, interactive map, and place section.
- [x] Add a ten-image hero carousel using the owner's waterfall, coffee, village, local life, and Kilimanjaro photographs; it transitions every 8.2 seconds and can be paused or changed manually.
- [x] Include the supplied Kilimanjaro vista and additional owner-selected village, coffee-growing, and visitor-view photographs in the hero rotation.
- [ ] Review and approve the homepage's editorial design, typography, palette, and complete motion behavior.
- [x] Use the owner's supplied waterfall, coffee, highland, village, and aerial video assets in the experience.
- [x] Replace the broken film placeholder with an available Materuni village clip and readable editorial overlay.
- [x] Add custom play/pause and sound controls without native time, volume slider, or overflow controls.
- [x] Add a scroll-direction-aware header that hides on downward scroll and returns on upward scroll.
- [x] Serve MapLibre's worker from a stable local URL to resolve the worker loading error under Next.js Turbopack.
- [x] Add the Materuni installable web-app baseline: manifest, phone and desktop icons, install guidance in Swahili and English, service-worker caching, and an offline fallback that does not cache large video files.
- [ ] Complete the Waterfalls page, visitor guide, story pages, and map experience.
- [x] Add an initial Swahili and English homepage and language switch; local language review remains pending.
- [ ] Complete search metadata, social sharing previews, accessibility, and media optimization.

### Phase 6 — Review and launch readiness

- [ ] Review every factual claim and translation with the agreed local reviewers.
- [ ] Review media consent, attribution requirements, captions, and corrections contact.
- [ ] Review desktop, phone, tablet, keyboard access, reduced motion, and low-bandwidth behavior at the agreed target sizes.
- [ ] Verify the install prompt and offline experience on Android, iOS, and desktop over the approved HTTPS domain before launch.
- [ ] Confirm map attribution and a useful fallback if 3D data is unavailable.
- [ ] Review production environment and domain configuration.
- [ ] Prepare approved launch content and social sharing assets.

### Phase 7 — Local preview, deployment, and launch

- [ ] Start the local development server and keep it available for the user's live review.
- [ ] Review the running website visually and resolve issues before marking launch-ready.
- [ ] Confirm the hosting provider, domain, and deployment access with the user.
- [ ] Deploy only after the user reviews the live preview and confirms the target server.
- [ ] Publish and check the public site, then record the launch date and any follow-up fixes.

### Phase 8 — Grow the living Materuni platform

- [ ] Establish a sustainable publishing rhythm with local contributors.
- [ ] Add coffee, landscape, culture, and community stories as approved source material becomes available.
- [ ] Add more map locations and map layers based on verified data.
- [ ] Review audience questions, page use, sharing, and local corrections.
- [ ] Prioritize the next release with the community and the user.

### Current checkpoint

- **Overall state:** interactive editorial homepage is running locally; it is a review draft and is not launch-ready.
- **Completed today:** five selectable Materuni media stories with transitions; custom film controls; a live OpenFreeMap/OpenStreetMap map with location marker and tilt/globe view; readable film copy; rounded media cards; bilingual homepage; scroll-direction-aware navigation; local MapLibre worker fix; production build; and live-page review with no browser console errors after the worker fix.
- **Media currently used:** owner-supplied waterfall, coffee, highland, and village photographs plus the supplied lightweight aerial village clip. The 383 MB original film remains local and is not committed; it needs a properly optimized web version before use. Other clips remain inventoried for the next content pass.
- **Still required before launch:** full visual approval at desktop, tablet, and phone target sizes; local review of facts and translation; consent checks for identifiable people; media optimization and captions; map service/coverage review; accessibility and low-bandwidth review; production configuration; and explicit launch approval.
- **Local preview:** `http://127.0.0.1:3000/`.

---

### 1. Project North Star

Build a world-class digital home that helps people everywhere understand **what Materuni is**: a real place on the slopes of Kilimanjaro, known for Materuni Waterfalls and shaped by its landscape, community, culture, daily life, and stories.

The first experience should make a visitor feel the beauty of Materuni, understand where it is, and find reliable information for discovering it. Over time, the platform should become a living, community-informed record of Materuni that can grow through new stories, places, media, and local knowledge.

This is not a generic tourism template, a hotel or tour booking product, or a social-network clone. Technology, design, maps, and motion serve the place and its stories.

### 2. Product Principles

1. **Place before platform.** Every feature must help people understand, explore, or responsibly represent Materuni.
2. **Waterfalls lead; Materuni is the subject.** Materuni Waterfalls is the strongest initial doorway, while the identity can expand to the wider area and its people.
3. **Local truth, global welcome.** Start with Swahili and English. Use community-reviewed language and descriptions for Chagga heritage and local knowledge.
4. **Visual ambition with purpose.** Use original photography, film, editorial typography, art direction, and considered motion. Avoid decoration that hides information or slows the experience.
5. **Trust is part of the product.** Distinguish verified facts, attributed stories, visitor guidance, and information that still needs confirmation.
6. **Community agency.** People featured in stories should understand where and how their words, images, and knowledge may be used.
7. **Mobile-first and low-bandwidth aware.** The experience must work well on common phones and slower connections, with lightweight alternatives to large video and 3D scenes.
8. **Grow from evidence.** Add accounts, submissions, commerce, and advanced services only when real community and visitor needs justify them.

### 3. What “Materuni” Must Mean to a Global Visitor

The platform should answer these questions clearly and consistently:

- Where is Materuni, and how is it related to Uru Mashariki, Moshi, and Kilimanjaro?
- What is Materuni Waterfalls, and what can a visitor experience there?
- What makes the surrounding landscape distinctive?
- What should someone know before planning a visit?
- What stories, people, and local context make Materuni more than a waterfall stop?
- Which information is confirmed, who confirmed it, and when was it last reviewed?

Create a concise, approved place description and a source-of-truth record for names, coordinates, geographic references, spellings, and core facts. Public copy must not imply official endorsement unless the relevant community or institution has authorized it.

### 4. Audiences and Their Main Jobs

#### International visitors

Discover Materuni, understand what makes it special, see where it is, and plan a visit with confidence.

#### Tanzanian visitors

Explore a Kilimanjaro destination, share it with others, and find clear local context and practical information.

#### Materuni residents and local contributors

See their place represented with dignity, contribute stories or corrections through a clear process, and understand how published material is used.

#### Researchers, media, and cultural partners

Find attributable facts, high-quality media, clear permissions, and a reliable contact route.

#### Tourism and community partners

Share accurate information and direct visitors to locally verified services without allowing commercial listings to take over the platform's identity.

### 5. Brand and Editorial Direction

#### Brand work

- Develop and assess name options, pronunciation, spelling, domain availability, and social handles.
- Confirm that the name is acceptable to relevant local voices and does not misrepresent ownership or official status.
- Create a logo system, type scale, color palette, icon style, photography direction, motion principles, and usage rules.
- Establish a clear editorial voice: vivid, welcoming, respectful, specific, and factual.

#### Initial visual direction

Explore a cinematic editorial identity inspired by forest, water, coffee, mist, and mountain light. A first palette to test:

| Token | Starting value | Purpose |
|---|---:|---|
| Forest night | `#102A25` | Cinematic hero and dark sections |
| Deep forest | `#1D493B` | Primary brand color |
| Water turquoise | `#75D4CF` | Interaction accent and water references |
| Coffee earth | `#B87543` | Warm secondary accent |
| Mist | `#F1F0E8` | Editorial reading surfaces |
| Soft white | `#D9E1D8` | Text on dark surfaces |

Treat these as design hypotheses until tested against real Materuni photography and accessibility contrast.

#### Editorial rules

- Lead with actual Materuni imagery wherever possible.
- Caption photographs with place, date where known, photographer or source, and usage permission.
- Avoid poverty tourism, exoticizing language, unsupported superlatives, and invented cultural explanations.
- Separate editorial storytelling from sponsored or commercial content.

### 6. Information Architecture

#### Primary navigation

- **Discover** — the main Materuni introduction.
- **Waterfall** — the signature attraction and its visitor guide.
- **Explore the Map** — an interactive place-based view.
- **Stories** — editorial features and community narratives.
- **Plan Your Visit** — confirmed practical guidance.

#### Core pages

1. **Home / Discover Materuni** — cinematic introduction, clear geographic context, featured waterfall, selected stories, map entry point, and visit-planning call to action.
2. **Materuni Waterfalls** — verified description, photo and film story, location, visitor context, and practical guidance.
3. **Explore Materuni** — interactive map with curated places and story-linked locations.
4. **Stories** — editorial index for landscape, coffee, culture, people, and seasonal life as material becomes available.
5. **Story detail** — a rich, shareable article or visual feature with author/source, date, location, captions, translation, and related places.
6. **Plan Your Visit** — transport and access information, preparation guidance, local contacts or providers only when verified, and links to navigation.
7. **About / Editorial standards** — project purpose, contributors, corrections process, image permissions, and contact information.

#### Later pages, only when supported

- Coffee and farming stories.
- Local heritage and oral history collections.
- Walking routes and additional points of interest.
- A local contributor portal or content-management workflow.
- Seasonal updates and event information.

### 7. Signature Experience and Interaction Design

#### Cinematic opening

- Begin with a carefully selected film or still image of Materuni Waterfalls.
- Keep the title and first action immediately legible over the media.
- Provide a poster image, graceful loading state, captions where needed, and a still-image fallback.
- Make motion optional and respect reduced-motion preferences.

#### Scroll-led visual story

Use a small number of intentional transitions to move from waterfall to forest, coffee landscape, and wider Materuni context. Each transition should reveal a new part of the story rather than create a decorative slideshow. Visitors retain control over pace and navigation.

#### Place-linked stories

Connect each featured story to its location. A visitor can move from a story to the map, and from a map point to its related story, without losing context.

#### Signature map moment

Create an optional, user-controlled camera journey from a global view toward Kilimanjaro and Materuni, then reveal selected places. Keep a standard two-dimensional map and direct navigation links available.

#### Motion system

- Define entrance, page-transition, map, gallery, and button motion separately.
- Use cross-fades, masked image reveals, subtle parallax, and controlled camera movement where they improve orientation or storytelling.
- Avoid constant autoplay, excessive scroll locking, and animations that prevent reading.
- Provide reduced-motion behavior and ensure all essential information remains available without animation.

### 8. Interactive Map Strategy

The map should help visitors understand place and context, not exist as a technology showcase.

#### First map layers

- Materuni and its verified geographic context.
- Materuni Waterfalls.
- Selected, confirmed points of interest and story locations.
- Visitor navigation links.

#### 3D decision

Prototype the target location before committing to a provider. MapLibre GL JS can render terrain from raster elevation data, but the renderer and the elevation/tile source are separate parts of the solution. Verify coverage, quality, attribution, terms, performance, and cost for Materuni. Google photorealistic 3D coverage is limited to supported regions, so do not assume it covers this rural location. If detailed imagery is unavailable, create a truthful stylized terrain experience using elevation, hillshade, contours, and original media rather than presenting fabricated realism.

#### Map quality requirements

- Always include a fast, accessible 2D alternative.
- Show attribution and data sources.
- Keep map controls understandable on phones.
- Do not publish sensitive locations or private residences without a clear reason and permission.
- Test loading and usability on slower mobile connections.

### 9. Content and Media Production System

#### Initial content package

- An approved Materuni place description.
- A verified Waterfalls feature page.
- A concise visit guide.
- A small set of original, high-quality photographs.
- One strong short film and one lightweight still-image alternative.
- A starter set of stories or field notes with proper attribution and consent.
- Swahili and English versions of the main visitor information.

#### Media workflow

1. Identify the subject, location, creator, date, and purpose.
2. Obtain permission for identifiable people and any restricted cultural material.
3. Record caption, credit, license or permission scope, language, and relevant location.
4. Edit and optimize master media into responsive sizes and efficient web formats.
5. Prepare subtitles or transcripts for video and meaningful alternative text for images.
6. Publish with the source, review date, and correction path.

#### Sustainable publishing rhythm

Plan a realistic editorial cadence before promising daily updates. A small, consistent release of new stories, seasonal imagery, and verified visitor information is more trustworthy than frequent low-value posts.

### 10. Trust, Consent, and Community Participation

- Establish who can approve place facts, cultural descriptions, and community stories.
- Use a written consent and media-use process in Swahili and English.
- Explain where content may appear, how it may be translated, and how a contributor can request a correction or removal.
- Clearly label factual information, personal testimony, editorial interpretation, and unverified submissions.
- Maintain a corrections contact and a visible editorial standards page.
- Protect minors and avoid publishing sensitive personal or location information unnecessarily.
- Review applicable Tanzanian data-protection and content requirements before collecting personal information or opening public submissions.

### 11. Technical Architecture Decisions

Make architecture choices after the content workflow and launch scope are agreed.

#### Frontend

- Rebrand the existing Next.js and React frontend as the Materuni project.
- Retain only dependencies that serve the public experience.
- Use server-rendered or statically generated editorial pages where practical for speed, discoverability, and sharing.
- Keep interactive map and motion components isolated so they do not make every page heavy.
- Use semantic HTML, responsive images, accessible navigation, and clear metadata.

#### Content management

Compare a simple file-based editorial workflow with a hosted or self-managed content-management system. Choose based on who will publish, how often content changes, translation needs, media volume, and available maintenance capacity. Do not keep the old authentication backend solely because it exists.

#### Backend and data

The old PATANA backend is outside the Materuni launch scope unless a specific requirement proves otherwise. The first public site can use a content workflow without user accounts. Reintroduce a backend only for an agreed need such as contributor submissions, editorial review, or a maintained community archive.

#### Maps and media

- Choose a map renderer and data provider after the Materuni prototype.
- Decide where large video and image files will be hosted, with a cost and bandwidth plan.
- Keep secrets out of source code and public environment variables.
- Track third-party licenses, attribution, and usage limits.

#### Search and sharing

- Give each place and story a stable URL.
- Add page titles, summaries, canonical URLs, language metadata, and share images.
- Create a sitemap and structured place information when facts and coordinates are verified.
- Make shared pages useful without requiring an account.

### 12. Phased Delivery Plan

#### Phase 0 — Preserve and inventory

- Record the current repository state and existing user changes.
- Inventory current frontend, dependencies, assets, environment files, and Git changes.
- Classify each item as keep, repurpose, remove, or archive.
- Keep unrelated documents and personal files outside destructive cleanup.

**Exit condition:** a reviewed inventory and a safe baseline for the rebrand.

#### Phase 1 — Discovery and local validation

- Confirm audience, project ownership, local review partners, and intended meaning of “official.”
- Verify Waterfalls facts, location, visitor information, names, and spellings.
- Identify photo/video availability, rights, consent needs, and translation reviewers.
- Review similar destination, editorial, and mapping experiences for patterns and gaps.

**Exit condition:** approved product brief, source list, initial content checklist, and named decisions still open.

#### Phase 2 — Brand and editorial foundation

- Select project name and test pronunciation, local acceptability, domain, and social handles.
- Approve the positioning statement, voice, visual direction, and initial palette.
- Define story formats, image credit rules, consent, and corrections process.

**Exit condition:** usable brand and editorial guide.

#### Phase 3 — Experience design

- Map user journeys for international visitors, Tanzanian visitors, and local contributors.
- Create page structure and low-fidelity wireframes.
- Design the home hero, Waterfalls page, visit guide, story template, and map entry.
- Prototype transitions and the 3D map moment using real Materuni assets or clearly marked placeholders.
- Review mobile layouts, readability, keyboard access, and reduced-motion behavior.

**Exit condition:** agreed, reviewable design prototype and responsive behavior.

#### Phase 4 — Content and technical setup

- Decide the publishing workflow and whether a CMS is needed for launch.
- Define content fields for places, stories, creators, media, credits, permissions, languages, and review dates.
- Confirm map/data provider, media hosting, domain, deployment, and secret management.
- Remove obsolete PATANA identity and functionality according to the approved inventory.

**Exit condition:** content model and technical plan match the approved experience.

#### Phase 5 — Build the first public release

- Implement the global Materuni identity, navigation, home experience, and responsive design system.
- Build the Waterfalls story and visitor guide.
- Add the gallery and purposeful video/image transitions.
- Add the map with verified location data, source attribution, and a 2D fallback.
- Add Swahili and English content for launch-critical pages.
- Add search metadata, share previews, accessibility support, and optimized media.

**Exit condition:** all launch pages contain approved content and work across supported screen sizes.

#### Phase 6 — Review and launch readiness

- Review facts and translations with the designated local reviewers.
- Review image/video permissions, credits, captions, and corrections route.
- Inspect mobile usability, keyboard navigation, reduced-motion behavior, loading, and map fallbacks.
- Confirm domain, analytics with privacy-conscious settings, and production configuration.
- Prepare launch stories and social media share assets.

**Exit condition:** no unresolved critical content, permission, navigation, or launch configuration issues.

#### Phase 7 — Launch and learn

- Publish with the Waterfalls experience and a small set of supporting Materuni stories.
- Share through social channels, local partners, and relevant media contacts.
- Collect visitor questions and local corrections through a clear contact route.
- Review what people discover, share, and struggle to find.

**Exit condition:** a documented first review cycle and a prioritized update list.

#### Phase 8 — Grow the living Materuni platform

Add only after the first release shows a real need:

- Coffee and farming features.
- More community stories and oral histories.
- Additional places and map layers.
- Seasonal or event updates.
- A contributor and editorial-review workflow.
- Additional languages with capable reviewers.
- Ethical partnerships, media licensing, grants, or sponsorship with editorial independence.

### 13. What Is Out of Scope for the First Release

- Hotel, tour, or payment booking systems.
- A full social network with public profiles, follows, likes, and unrestricted comments.
- Publicly publishing unreviewed submissions.
- A complex administrative dashboard without an identified editorial team.
- A costly photorealistic 3D map before coverage and usage terms are verified.
- Claims of official status without authorization.

### 14. Measures of Success

#### Understanding

- Visitors can identify where Materuni is and understand that it is more than a waterfall.
- Core questions about the Waterfalls and visiting are answered clearly.

#### Experience

- The site feels distinctive and polished on phones and larger screens.
- Media and map content remain usable on slower connections.
- People can navigate without relying on animation or a mouse.

#### Trust and representation

- Published facts have sources or a clear review process.
- Featured contributors understand and approve the use of their material.
- Corrections can be submitted and handled visibly.

#### Reach and sustained growth

- Visitors discover the site through search and shared stories.
- Stories and place pages are shared and revisited.
- The publishing cadence can be maintained by the people and resources available.

### 15. Immediate Next Decisions

Before implementation, agree on:

1. The first audience to prioritize while keeping the site welcoming to others.
2. Whether the public name is **Materuni** with **Materuni Waterfalls** as the lead attraction.
3. Who can verify local facts and review Swahili/English copy.
4. What original photographs and videos are available, and what permissions apply.
5. Whether the initial map should prioritize a polished 2D map with 3D terrain as an enhancement, or whether a 3D prototype is required before page design is approved.
6. Who will publish updates after launch and how often that is realistic.

The implementation should begin only after the roadmap, first audience, name direction, available media, and initial content scope have been reviewed together.
