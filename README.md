# Fieldnotes — React Blog UI

A clean, responsive React blog interface displaying post cards loaded from a local JSON file, with live search, category/tag filtering, sorting, bookmarking, dark mode, and an article reader modal.

## Features

- **JSON-driven post feed** (`src/data/posts.json`) with 10 curated sample articles, metadata, tags, and full readable bodies.
- **Instant search** across title, excerpt, author, category, and tags (press `/` to focus, `Esc` to clear).
- **Multi-faceted filtering** by category pills (with live counts), tag chips, saved/bookmarked filter, and sort order (Newest, Oldest, Shortest read, Longest read).
- **Editorial featured layout** that highlights the lead article when browsing unfiltered.
- **Article reader modal** with full article view, reading progress metadata, bookmark toggle, and Previous/Next article navigation.
- **Light & dark themes** and **saved bookmarks** persisted in `localStorage`.
- **Zero external image dependencies**: deterministic SVG cover art per post so every card renders crisply offline.

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
├── components/
│   ├── CoverArt.jsx        # Offline SVG editorial covers per post
│   ├── EmptyState.jsx      # Zero-results state with reset button
│   ├── Header.jsx          # Masthead, saved count, and theme toggle
│   ├── Icons.jsx           # Lightweight inline SVG icons
│   ├── PostCard.jsx        # Featured and standard blog post cards
│   ├── PostModal.jsx       # Full article reader overlay
│   └── SearchFilterBar.jsx # Search, category pills, tag & sort controls
├── data/
│   └── posts.json          # Blog post dataset
├── App.jsx                 # Filtering, sorting, state, and layout
├── index.css               # Design tokens, light/dark themes, responsive layout
└── main.jsx                # React entry point
```
