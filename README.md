# NoteNest

**A global, distraction-free platform for sharing academic notes, with AI-powered checks for possible writing and academic errors.**

## Current prototype: v0.1

This is a front-end demonstration built with HTML, CSS and vanilla JavaScript. It includes:

- Search and filter a sample notes library by institution, department, semester and unit
- Upload a PDF with academic metadata
- Demonstration review screen for AI quality-support workflow
- Read and download PDFs uploaded in the current browser
- Submit and display requests for notes
- Responsive layout for desktop and mobile

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. No build step or package installation is required.

For best results, use a local development server such as VS Code Live Server.

## Important prototype limitations

- Sample library entries are illustrative catalogue records, not actual downloadable course notes.
- Uploaded PDF data and request records are stored in browser `localStorage`; they are not shared between users or devices.
- The AI review is a clearly labelled demonstration. It does not call an AI model and does not verify academic correctness.
- This prototype does not yet include authentication, moderation, cloud storage, backend APIs or production security.
- Browser storage is limited. The upload demo restricts PDFs to 4 MB.

## Planned next stage

1. Firebase Authentication for student accounts.
2. Cloud Firestore for note metadata and note requests.
3. Firebase Storage for PDF files.
4. Server-side access rules, uploader ownership and moderation.
5. A real AI-assisted review service with explicit human approval.
6. Automated tests, deployment and evidence for TRL 4 validation.

## Responsible sharing

Upload only material you created or have permission to share. AI flags must be treated as suggestions, not authoritative corrections. Original documents should remain unchanged unless the uploader explicitly approves a replacement.

## Project team

- Harimithra P.
- Sarathi S.
- Dharanish K.G.
- Saisabareesh V.

## Status

Front-end proof-of-concept. Not yet a validated TRL 4 system.
