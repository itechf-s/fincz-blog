# Bookmark, Progress Tracking & Smart Resume — Implementation Guide

Complete technical documentation of the client-side (`localStorage`) learning tracker, bookmark system, course progress `%`, and smart resume UI implemented on **Fincz Learn**. Use this guide as a blueprint to port the exact feature to **theislah.com** (or any Hugo/Next/Astro site).

---

## 1. Architecture Overview

The system is **100% client-side** (no backend or login required) and reactive across all UI widgets via a single `CustomEvent` (`fincz:learning-updated`).

```mermaid
flowchart TD
    LS["localStorage (fincz_learn_progress_v1)"] <-->|"getState / saveState"| CORE["window.FinczLearn Core API"]
    CORE -->|"dispatches fincz:learning-updated"| EVT["Event Bus"]
    EVT --> CW["Continue Learning & /bookmarks/ Widget"]
    EVT --> AUB["Top Utility Bar (Bookmark, Done, Course %, Smart Resume)"]
    EVT --> END["Bottom Lesson Bar (Complete & Next)"]
    EVT --> SB["Sidebar Badges (✓, Bookmark, Last-Read Dot)"]
```

---

## 2. Files Inventory (Fincz Learn)

| File | Purpose |
| :--- | :--- |
| [assets/js/fincz-learning.js](file:///home/ahmad/NIDE/fincz-blog/assets/js/fincz-learning.js) | Core `window.FinczLearn` state engine, sidebar badge decorator, scroll/heading tracker, utility bar handlers, continue-learning renderer, and bottom bar handlers. |
| [assets/css/fincz-learning.css](file:///home/ahmad/NIDE/fincz-blog/assets/css/fincz-learning.css) | All widget styles (dark/light mode, compact homepage mode on desktop & mobile, progress bars, smart resume banner). |
| [layouts/_partials/custom/head-end.html](file:///home/ahmad/NIDE/fincz-blog/layouts/_partials/custom/head-end.html) | Loads `css/fincz-learning.css` via Hugo Pipes (`minify \| fingerprint`). |
| [layouts/_partials/custom/footer.html](file:///home/ahmad/NIDE/fincz-blog/layouts/_partials/custom/footer.html) | Loads `js/fincz-learning.js` via Hugo Pipes (`minify \| fingerprint`) and includes `/bookmarks/` link. |
| [layouts/_partials/custom/content-begin.html](file:///home/ahmad/NIDE/fincz-blog/layouts/_partials/custom/content-begin.html) | Renders `continue-learning.html` and `article-utility-bar.html` at the top of content. |
| [layouts/_partials/custom/continue-learning.html](file:///home/ahmad/NIDE/fincz-blog/layouts/_partials/custom/continue-learning.html) | HTML markup + Hugo metadata (`data-mode`, `data-courses-meta`, `data-total-lessons`) for Homepage, `/courses/`, Course Landing, and `/bookmarks/`. |
| [layouts/_partials/custom/article-utility-bar.html](file:///home/ahmad/NIDE/fincz-blog/layouts/_partials/custom/article-utility-bar.html) | Top bar with Course Progress `%`, Audio (TTS), Reading Time, `Bookmark`, `Done`, PDF/Print, and Smart Resume banner (`Last: <Heading>` + `Jump`). |
| [layouts/_partials/custom/content-end.html](file:///home/ahmad/NIDE/fincz-blog/layouts/_partials/custom/content-end.html) | Bottom action card on course lessons with `Bookmark` and `Complete & Next` (auto-marks lesson complete and navigates to next lesson). |
| [content/bookmarks/_index.md](file:///home/ahmad/NIDE/fincz-blog/content/bookmarks/_index.md) | Dedicated `/bookmarks/` dashboard showing all courses progress, resume card, and full bookmarks list (with empty state). |

---

## 3. `localStorage` Data Schema

Key: `fincz_learn_progress_v1`

```json
{
  "version": 1,
  "completed": {
    "/courses/claude-code/module-01/01-intro/": {
      "url": "/courses/claude-code/module-01/01-intro/",
      "title": "1.1 Intro to Claude Code",
      "courseSlug": "claude-code",
      "courseTitle": "Claude Code: Master Course",
      "section": "courses",
      "completedAt": 1766123456789
    }
  },
  "bookmarks": {
    "/courses/claude-code/module-04/03-custom-slash-commands/": {
      "url": "/courses/claude-code/module-04/03-custom-slash-commands/",
      "title": "4.3 Custom Slash Commands",
      "courseSlug": "claude-code",
      "courseTitle": "Claude Code: Master Course",
      "section": "courses",
      "scrollPct": 89,
      "headingId": "quick-revision-summary",
      "headingText": "Quick Revision Summary",
      "savedAt": 1766123500000
    }
  },
  "lastReadByCourse": {
    "claude-code": {
      "url": "/courses/claude-code/module-04/03-custom-slash-commands/",
      "title": "4.3 Custom Slash Commands",
      "courseSlug": "claude-code",
      "courseTitle": "Claude Code: Master Course",
      "section": "courses",
      "scrollPct": 89,
      "headingId": "quick-revision-summary",
      "headingText": "Quick Revision Summary",
      "totalLessons": 19,
      "updatedAt": 1766123500000
    }
  },
  "lastVisited": { "...same shape as lastReadByCourse entry..." }
}
```

### Key Design Rules
- **URL Normalization**: Always normalize URLs (`pathname` with trailing `/`, stripping `#hash` and `?query`) before using them as object keys so `/courses/foo` and `/courses/foo/` never duplicate.
- **Smart Resume Tracking**: A throttled `scroll` listener computes `scrollPct` and finds the nearest visible `h2`/`h3` (`headingId` + `headingText`). When returning to a lesson with saved scroll/heading (`scrollPct > 5`), a dismissible Smart Resume banner (`Last: <Heading>` + `Jump`) scrolls smoothly to `#headingId` or the saved `scrollPct`.

---

## 4. Core JS API (`window.FinczLearn`)

- `getState()` / `saveState(state)` — Reads/writes `localStorage` safely (handles private mode / quota errors) and dispatches `fincz:learning-updated`.
- `isCompleted(url)` / `setCompleted(meta, done)` / `toggleCompleted(meta)`
- `isBookmarked(url)` / `setBookmark(meta, saved)` / `toggleBookmark(meta)` / `removeBookmark(url)`
- `recordVisit(meta)` — Updates `lastVisited` and `lastReadByCourse[courseSlug]`.
- `updateScroll(meta)` — Throttled update of `scrollPct`, `headingId`, `headingText` on `lastVisited`, `lastReadByCourse`, and existing `bookmarks[url]`.
- `clearAll()` — Resets state cleanly.

---

## 5. UX & Mobile Design Lessons Learned

1. **Compact Homepage Mode (`data-mode="home"`)**:
   - Showing full bookmark cards above the Hero pushes the Hero title and primary CTA below the fold on mobile (and clutters desktop).
   - Solution: On `data-mode="home"`, show a compact single-row `Resume →` card + a 1-line `Saved Bookmarks (N)` + `View all →` link to `/bookmarks/`. Keep the full bookmark list and all-courses progress grid on `/bookmarks/` and course landing pages.
2. **Avoid Redundant Status Text**:
   - Don't repeat `"Completed ✓"` both as a pill label and inside the button on mobile; show `"Completed ✓"` pill + `"Next →"` or keep one clean indicator.
3. **Hugo `strings.Trim` Argument Order**:
   - In Hugo templates, `strings.Trim` takes `(STRING, CUTSET)` — always write `strings.Trim .RelPermalink "/"` (not `strings.Trim "/" .RelPermalink`).
4. **Hugo Pipes for Performance**:
   - Keep CSS/JS out of page partials and load minified + fingerprinted bundles from `assets/` so every page stays lightweight and browser-cached.

---

## 6. Checklist to Implement on `theislah.com`

1. **Rename Storage & Namespace**:
   - Replace `fincz_learn_progress_v1` -> `theislah_learn_progress_v1`
   - Replace `window.FinczLearn` -> `window.IslahLearn`
   - Replace `fincz:learning-updated` -> `islah:learning-updated`
2. **Map Your Content Sections**:
   - In `article-utility-bar.html` and `continue-learning.html`, replace `"courses"` / `"guides"` / `"practice"` with `theislah.com` sections (e.g., `courses`, `series`, `articles`, `duas`, `tafsir`).
   - If `theislah.com` uses Next.js / MDX instead of Hugo, wrap the same `localStorage` hook in a React `useLearningTracker` hook + `<ContinueLearning />`, `<ArticleUtilityBar />`, and `/bookmarks` route.
3. **Add `/bookmarks` Dedicated Page**:
   - Link it in the footer (and `"View all →"` inside the homepage compact widget) so users can manage all saved bookmarks and see overall progress in one place.
4. **Test Mobile (`<= 640px`) + Dark Mode**:
   - Verify `min-height: 36px-44px` tap targets, single-line `text-overflow: ellipsis` on long titles, and no horizontal overflow.
