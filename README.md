# Edu Learn

A multi-page e-learning and course discovery web platform designed to help learners explore courses, read educational articles, view instructor/team details, sign in, and reach out through a structured frontend experience.

Edu Learn organizes its interface inside `edulearn-project/` with dedicated views for landing, course discovery, editorial content, authentication, and contact workflows, paired with custom stylesheets, interactive scripts, and a bundled SVG/image asset library.

🚀 Live Demo

Repository: https://github.com/Raneesh-69/edu-learn.git

---

## Features

### 🎓 Hero & Course Discovery

Present value propositions, search for topics, and browse 12 courses across 4 learning tracks (40h average per course, 4.7★ rating).

### 📚 Multi-Page Learning Navigation

Navigate across dedicated static views including `index.html`, `about.html`, `courses.html`, `blog.html`, `contact.html`, and `login.html`.

### 📰 Editorial & Blog Layouts

Showcase articles and learning updates using `blog.html` and supporting editorial artwork assets.

### 🏫 About & Platform Overview

Communicate mission, learning tracks, and team context through `about.html`.

### 🔐 Authentication View

Provide a dedicated sign-in interface via `login.html` for learner access flows.

### ✉️ Contact & Inquiry Flow

Capture learner or partner inquiries through `contact.html`.

### 🎨 Layered Styling & UI Upgrades

Combine base presentation rules in `css/style.css` with layout enhancements and polish in `css/upgrade.css`.

### ⚡ Interactive Client Behavior

Drive UI interactions, transitions, and stateful enhancements via `js/script.js` and `js/upgrade.js`.

### 🖼️ Vector & Visual Asset Pack

Ship 30+ SVG illustrations (`images/art/hero.svg`, `s1.svg`–`s3.svg`, `c7.svg`–`c12.svg`, `b7.svg`–`b9.svg`, `p1.svg`–`p16.svg`) alongside photographic slots under `images/`.

### 🌐 Responsive Web Structure

Structured for desktop, tablet, and mobile viewports across all HTML entry points.

---

## Tech Stack

### Frontend

- HTML5 (`index.html`, `about.html`, `courses.html`, `blog.html`, `contact.html`, `login.html`)
- CSS3 (`css/style.css`, `css/upgrade.css`)
- JavaScript (`js/script.js`, `js/upgrade.js`)
- SVG & Raster Media Assets (`images/art/*.svg`, `images/*.jpg`)

### Backend

- Static / Frontend-only bundle (no backend runtime files present in `edulearn-new-layouts.zip`)

### Database

- None bundled in archive

### AI

- None integrated in the current archive build

### Tools & Deployment

- Git
- GitHub (`Raneesh-69/edu-learn`)
- VS Code
- Static / Cloud Web Hosting (Netlify / Vercel / GitHub Pages)

---

## Edu Learn | HTML5, CSS3, JavaScript

- Built a multi-page e-learning frontend packaged under `edulearn-project/` with dedicated landing, catalog, blog, about, contact, and login pages.
- Authored modular stylesheets (`css/style.css` and `css/upgrade.css`) to separate core layout rules from visual upgrades.
- Implemented client-side interactivity and UI enhancements across `js/script.js` and `js/upgrade.js`.
- Organized course, blog, hero, and team media slots in `images/` alongside scalable SVG artwork in `images/art/`.
- Included an existing project `README.md` inside `edulearn-project/` for repository documentation.

---

## Usage

### User

1. Extract `edulearn-new-layouts.zip` and open the `edulearn-project/` directory.
2. Launch `index.html` in a browser or serve the folder with a local static server (such as VS Code Live Server).
3. Use the top navigation bar to switch between Home, About, Courses, Blog, Contact, and Login.
4. Search or browse available courses and learning tracks from the landing and catalog views.
5. Test form layouts and interactions on `login.html` and `contact.html`.
6. Replace zero-byte placeholder images in `images/` (`hero-bg.jpg`, `course1.jpg`–`course3.jpg`, `blog1.jpg`–`blog2.jpg`, `team1.jpg`) with production assets before publishing.

### Project Structure

The archive contains 52 entries (134,904 bytes uncompressed) centered on:

- `edulearn-project/index.html`
- `edulearn-project/courses.html`
- `edulearn-project/blog.html`
- `edulearn-project/about.html`
- `edulearn-project/contact.html`
- `edulearn-project/login.html`
- `edulearn-project/css/style.css` & `css/upgrade.css`
- `edulearn-project/js/script.js` & `js/upgrade.js`
- `edulearn-project/images/` & `images/art/`
- `edulearn-project/README.md`

### Asset Verification

Before deploying, verify:

- Raster image files in `images/` (currently 0 bytes in the zip metadata)
- SVG art references in HTML/CSS/JS
- Relative asset paths when deploying to a subpath

### Analytics

No client-side analytics SDK or telemetry pipeline is included in the archive inventory.

---

## Future Improvements

🖼️ Populate raster image placeholders in `images/` (`hero-bg.jpg`, `course1.jpg`–`course3.jpg`, `blog1.jpg`–`blog2.jpg`, `team1.jpg`)

🔍 Wire live search and filtering on the landing and courses views

🎓 Add interactive course syllabus, lesson previews, and progress tracking

🧾 Consolidate `edulearn-project/README.md` with the root repository `README.md`

🔐 Connect `login.html` to a real authentication backend and session store

✉️ Connect `contact.html` to a transactional form API or serverless handler

🌙 Add persisted dark/light theme preferences alongside `upgrade.css`

♿ Audit keyboard navigation, ARIA labels, and contrast across all pages

📦 Add a build/lint/minification step for CSS and JS bundles

🚀 Configure automated preview deployments on Vercel or Netlify

---

## 🤝 Connect With Me

I’m always open to collaborations, internships, hackathons, and project opportunities.

📌 GitHub: https://github.com/Raneesh-69

📌 LinkedIn: https://www.linkedin.com/in/pitamber-raneesh-joga-79656a351

📌 Email: prjoga9@gmail.com

## Author

Raneesh Joga

Built as a responsive multi-page e-learning frontend showcase to structure course discovery, editorial layouts, and UI polish for web portfolios.
