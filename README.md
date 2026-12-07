# Resume Builder

A browser-based resume editor with a live A4 preview. Fill in your details, pick a template and download a clean, ATS-friendly PDF. No sign-up, no server: your resume stays in your browser.

**Live:** https://resume-builder-shalini.vercel.app

## Features

- **Live A4 preview** that updates as you type, with page-break markers and a page counter
- **Three templates:** Classic, Modern (two-column) and Minimal
- **Design controls:** six accent colours plus a custom picker, three fonts and three text sizes
- **Flexible sections:** experience, projects, education, skills, achievements and certifications. Reorder sections, hide any of them, and reorder or delete entries (with undo)
- **Resume strength meter** with the next suggestion to improve it
- **Autosave** to the browser, plus **Save file / Import** as JSON to move a resume between devices
- **Download PDF** through the browser's print dialog, with real selectable text that applicant tracking systems can read
- Responsive layout with Edit and Preview tabs on phones

## Tech

Plain HTML, CSS and JavaScript with no build step and no dependencies. Deployed as a static site on Vercel.

```
index.html   app shell
styles.css   app UI, resume templates and print styles
app.js       state, editor, rendering, storage and export
vercel.json  clean URLs and security headers
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Author

Shalini Gupta · [Portfolio](https://shalinigupta-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/shalinigupta35/) · [GitHub](https://github.com/Shalinigupta30)
