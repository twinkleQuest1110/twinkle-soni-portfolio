# Twinkle Soni — Personal Portfolio

A responsive React + Vite portfolio with a custom editorial / developer aesthetic, dark and light themes, mobile navigation, and motion details.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. Replace the TS initials photo placeholder in `src/App.jsx` with your own image.
   - Put your image in `public/profile.png`.
   - In the hero section, replace the `.photo-placeholder` block with:
     `<img className="profile-photo" src="/profile.png" alt="Twinkle Soni" />`
   - Add `.profile-photo { width:100%; height:100%; object-fit:cover; }` to `src/styles.css`.
2. Update project repository URLs in `src/App.jsx` to the exact repositories for each project.
3. Add a resume PDF to `public/resume.pdf` and add a resume download link if desired.
4. Add certificate credential URLs if you have them.

## Deployment

Import the project into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

All profile links and personal information are centralized near the top of `src/App.jsx`.
