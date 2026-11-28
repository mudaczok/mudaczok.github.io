---
title: 'Full Feature Test: Lightbox, Rich Editor & Custom Blocks'
published: false
date: 2026-11-28 16:25:00 +01:00
tags:
  - web
  - experiments
  - dev
excerpt: Testing custom Open Graph covers, native dialog lightbox, callouts, spoilers, code copy buttons, and responsive video embeds.
image: /assets/images/488-1200x630.webp
---

This is a complete test post designed to verify every visual and technical enhancement added to the blog and the new rich text editor.

## Typography and Callout Blocks

Standard paragraphs flow naturally with comfortable line height and automatic anchor links (`#`) next to every heading. Hover over any heading to copy a direct link to that specific section.

<div class="callout callout-note"><strong>Note</strong><p>This is a standard informational callout block created via the custom toolbar button.</p></div>

<div class="callout callout-tip"><strong>Pro Tip</strong><p>Click on the image below to open it inside the native HTML dialog lightbox with backdrop blur. Press Esc or tap outside to close.</p></div>

<div class="callout callout-warning"><strong>Warning</strong><p>Toggle the "Опубликовано" switch off in the admin panel whenever you want to save an unfinished draft without exposing it to RSS or search engines.</p></div>

## Image Lightbox Test

Below is a sample landscape illustration with an `alt` caption. Clicking it should open the full-screen lightbox and display the caption pill underneath:

![Minimalist architectural geometry in monochrome light](https://picsum.photos/seed/archtest/1200/750)

## Collapsible Spoiler & Data Table

Here is a native `<details>` spoiler block to test smooth toggling without external scripts:

<details class="post-spoiler"><summary>Click to reveal hidden technical details</summary><div class="spoiler-body">Everything inside this block stays neatly tucked away until the reader explicitly expands it. It works identically in both light and dark themes.</div></details>

### Feature Verification Checklist

| Feature | Implementation | Status |
| :--- | :--- | :--- |
| Image Lightbox | Native `<dialog>` + backdrop blur | Active |
| Page Transitions | Cross-Document View Transitions API | Active |
| AI Discovery | `/llms.txt` & `/llms-full.txt` | Active |
| Search & Theme | Delegated Vanilla JS + `localStorage` | Active |

## Code Block with Copy Button

Hover or tap the top-right corner of the snippet below to verify the `Copy` → `Copied!` button behavior:

```javascript
async function verifyBlogSetup(endpoint = '/llms.txt') {
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`Endpoint check failed: ${response.status}`);
  }
  const text = await response.text();
  console.log('AI index ready, bytes:', text.length);
}

verifyBlogSetup();
```

## Responsive Video Embed

Finally, an embedded privacy-enhanced YouTube player (`youtube-nocookie.com`) to verify 16:9 aspect ratio scaling on mobile and desktop screens:

<iframe width="560" height="315" src="https://www.youtube.com/embed/ozjCAazp4Bo?si=Pqaanv1Sg38j4Kmo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

> "Simplicity is about subtracting the obvious and adding the meaningful."
