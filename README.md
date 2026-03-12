# Students Table (Frontend Only)

Full Stack Assignment (Frontend Mandatory): a **Students Table** built with React where **all CRUD happens on the frontend** using **in-memory state / local seed data** (no database required).

## Features (as required)

- **Student list** with columns: **Name, Email, Age, Actions (Edit/Delete)**
- **Add student** form
  - All fields mandatory
  - Valid email format
- **Edit student** with pre-filled form
  - Same validations as Add
- **Delete student** with a confirmation dialog
- **Simulated loading state** on initial load
- **Excel download**
  - Download **filtered rows** (based on search)
  - Download **full data**

## Tech stack

- **React** (UI + state management)
- **Vite** (dev server + build)
- **JavaScript (JSX)**
- **CSS** (plain CSS files)
- **SheetJS (`xlsx`)** for exporting `.xlsx` in the browser
- **ESLint** for linting

## Project structure

```
src/
  components/
    Modal.jsx
    StudentForm.jsx
    StudentsTable.jsx
  data/
    seedStudents.js
  utils/
    exportExcel.js
    validators.js
  App.jsx
  App.css
  main.jsx
  index.css
```

## Getting started (local)

Install and run:

```bash
npm install
npm run dev
```

Build and preview production build:

```bash
npm run build
npm run preview
```

## Deployment (Vercel / Netlify)

This is a static React SPA. Use:

- **Build command**: `npm run build`
- **Output / publish directory**: `dist`

### Deploy to Vercel

- Import the repo into Vercel
- Framework preset: **Vite**
- Ensure output directory is **dist**
- Deploy

### Deploy to Netlify

- New site from Git
- Build command: `npm run build`
- Publish directory: `dist`
- Deploy

## Notes

- Data is stored **only in React state** (refreshing the page resets to seed data).
- Excel export downloads the current dataset to your machine as `.xlsx`.
