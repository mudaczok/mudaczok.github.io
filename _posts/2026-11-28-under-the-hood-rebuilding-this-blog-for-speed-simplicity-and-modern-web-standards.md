---
title: 'Under the Hood: Rebuilding This Blog for Speed, Simplicity, and Modern Web Standards'
published: true
date: 2026-11-28 18:41:00 +01:00
tags:
  - web
  - dev
  - ai
  - notes
excerpt: 'A complete architectural and visual overhaul of this personal blog: native browser APIs, zero-framework Vanilla JS, automated SEO and AI discovery, and a custom publishing workflow.'
image: /assets/images/nsl1bvnsl1bvnsl1.webp
---

Over the past few days, this blog went through a complete ground-up rebuild. The goal was straightforward: strip away everything bloated, avoid heavy JavaScript frameworks, and craft a fast, distraction-free reading and publishing experience that feels modern on both desktop and mobile devices.

Instead of turning a personal blog into a complex single-page application, the entire architecture leans into static generation with Jekyll and native browser capabilities. Everything loads in milliseconds, respects system color preferences, and stays lightweight by design.

## What Was Built & Upgraded

### Architecture & Performance
* **Zero-Framework Frontend:** Built entirely with semantic HTML, modular CSS custom properties, and clean Vanilla JavaScript—zero React, Vue, or external UI bloat.
* **Cross-Document View Transitions:** Smooth, native page-to-page transitions powered by the browser's `@view-transition` API with full support for `prefers-reduced-motion`.
* **Speculation Rules Prefetching:** Instant navigation via native Speculation Rules that prefetch internal links on hover while keeping system endpoints untouched.
* **Asset Optimization:** Automated WebP image compression, responsive 16:9 media embeds, lazy loading, and asynchronous image decoding across all articles.

### Reading Experience & UI Polish
* **Adaptive Light & Dark Themes:** Seamless theme switching synced with `localStorage` and OS color schemes, free of flash-of-unstyled-content (FOUC) on page load.
* **Native Dialog Lightbox:** Clicking any image inside an article opens a full-screen modal built on the native HTML `<dialog>` element with backdrop blur, keyboard (`Esc`) support, and automatic `alt`-text captions.
* **Instant Client-Side Search:** Real-time, debounced search directly from the header across post titles, body text, and tags without external search servers.
* **Interactive Content Blocks:** On-demand syntax highlighting with one-click code copying, collapsible spoilers with copy buttons, custom editorial callouts, section anchor links, and native Web Share integration.
* **Mobile & Notch Responsiveness:** Safe-area inset support (`env(safe-area-inset-*)`) and fluid layouts tested across iOS and Android viewports.

### Discovery, SEO & Publishing Workflow
* **Automated SEO & Structured Data:** Dynamic Open Graph tags, Twitter Cards, canonical URLs, Atom RSS feed, and Schema.org JSON-LD (`BlogPosting` and `BreadcrumbList`) generated automatically for every post.
* **AI-Ready Indexing:** Dedicated `/llms.txt` and `/llms-full.txt` endpoints alongside `sitemap.xml` so both traditional search engines and AI systems can index content cleanly.
* **Custom Editorial Workflow:** Powered by Sveltia CMS with draft mode toggles, tag management, live styled previews, and one-click insertion for callouts, spoilers, and privacy-enhanced YouTube embeds.

<div class="callout callout-tip"><strong>Design Philosophy</strong><p>Fast websites don't require complex stacks. Standard HTML, modern CSS, and native browser APIs already solve 95% of what people reach for heavy libraries to do.</p></div>

## Built With AI Transparency

In the spirit of full transparency: the entire redesign, frontend architecture, custom CSS/JS engineering, security hardening, and this release post itself were created in collaboration with **Gemini 4 Hydrogen** (Google's AI model). Every layout decision, responsive fix, native API integration, and editorial component was iteratively prototyped, audited, and refined through human-AI pair programming.
