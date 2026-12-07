# Ketan Sukhu — Engineering Portfolio

A responsive, interactive, static portfolio site built for GitHub Pages from the supplied 24-page engineering portfolio PDF.

## Deploy to GitHub Pages

1. Unzip this folder.
2. Copy the contents of `ketan-engineering-portfolio/` into the root of your GitHub repository (the `index.html` file should be at the repository root).
3. Commit and push the files.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, choose your publishing branch (usually `main`) and folder (`/ (root)`), then save.
6. Wait for GitHub Pages to publish the site.

No build step, package manager, or server is required. All local assets use relative paths, so the site also works when published from a project repository URL.

## Features

- Responsive layout for desktop, tablet, and mobile.
- Project category filters.
- Interactive project detail panels with contribution summaries and tool lists.
- Click-to-enlarge image galleries with previous/next navigation.
- Light/dark theme toggle.
- Mobile navigation and scroll progress indicator.
- Retained original portfolio images and certification scans.

## Customize

- Edit project text and image lists in `script.js` (the `DATA` object near the top).
- Edit colors, spacing, and typography in `styles.css`.
- Replace or add images in `assets/images/` and update their relative paths in `script.js`.
- Update the LinkedIn URL in `index.html` if needed.

## Source fidelity note

Project descriptions are reorganized and lightly edited from the supplied portfolio PDF for a web format. The original portfolio's embedded images are retained in `assets/images/`. Full-page renderings of all 24 original pages are included in `assets/images/original-pages/` for reference.
