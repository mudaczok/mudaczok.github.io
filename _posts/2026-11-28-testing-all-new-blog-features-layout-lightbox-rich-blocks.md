---
title: 'Testing All New Blog Features: Layout, Lightbox & Rich Blocks'
published: true
date: 2026-11-28 15:44:00 +01:00
tags:
  - web
  - experiments
  - dev
excerpt: |-
  A complete kitchen-sink test post verifying custom Open Graph covers, native dialog image lightbox, callouts, spoilers, code copy buttons, and responsive embeds."
  image: "https://picsum.photos/seed/blogcover/1200/630
image: https://picsum.photos/seed/blogcover/1200/630
---

This is a full-featured test entry designed to verify every visual and technical enhancement added to the blog. If you share this link in Telegram or X, it should pull the custom `1200×630` cover image and the manual excerpt defined in the front matter.

## Typography and Callout Blocks

Standard paragraphs flow naturally with comfortable line height and automatic anchor links (`#`) next to every heading. Hover over any heading above or below to copy a direct link to that specific section.

<div class="callout callout-note"><strong>Note</strong><p>This is a standard informational callout block created via the Sveltia CMS visual editor component.</p></div>

<div class="callout callout-tip"><strong>Pro Tip</strong><p>Click on any image below to open it inside the native HTML dialog lightbox with backdrop blur. Press Esc or tap outside to close.</p></div>

<div class="callout callout-warning"><strong>Warning</strong><p>Remember to toggle the "Опубликовано" switch off in the admin panel whenever you want to save an unfinished draft without exposing it to RSS or search engines.</p></div>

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
