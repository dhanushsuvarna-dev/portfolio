# Dhanush B C — Resume and Bio-data Website

A responsive, three-page personal website built with HTML, CSS, JavaScript, and jQuery.

The site opens in dark mode, with a header control to switch themes.

The Resume page displays the supplied PDF in an embedded viewer, with email, GitHub, and LeetCode links in a separate contact panel. Its viewer styling is reused from `styles/ResumePage.module.css`.

## Project files

```text
ResumeWebsite/
├── index.html
├── resume.html
├── biodata.html
├── Dhanush B C Resume.pdf
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run locally

You can open `index.html` directly in a browser. For a local web server, open PowerShell in this folder and run:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`. Press `Ctrl+C` in PowerShell to stop the server. The mobile navigation and smooth in-page scrolling use jQuery from its CDN, so those interactions need an internet connection.

## How the technologies work together

- **HTML** provides the content and semantic structure of each page, such as navigation, headings, sections, lists, and footer.
- **CSS** defines shared colours, typography, spacing, the resume columns, and layouts that adapt to smaller screens.
- **JavaScript** runs in the browser to respond to interactions and viewport changes.
- **jQuery** is used in `js/script.js` to toggle the mobile navigation, close it after a selection, and animate in-page navigation.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new repository, for example `resume-website`.
2. Upload all the files and folders listed above, keeping their folder structure and the PDF filename intact. Alternatively, use Git to push the project folder to the repository.
3. Open the repository’s **Settings** tab, then choose **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select the `main` branch and `/ (root)`, then save.
5. Wait for the Pages deployment to finish. GitHub will show the published site URL in the Pages settings.
6. Visit the published URL and test the Home, Resume, and Bio-data navigation, the PDF download, and the GitHub, LeetCode, and email links.

GitHub Pages hosts static files. This site does not need a build step or a backend server.
"# portfolio" 
