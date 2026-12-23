# my-portfolio

## Nithiyasree I | Portfolio

A single-page portfolio built with React 19 and Vite 8. The contact form submits directly to Formspree; the site does not require a custom backend.

## Run locally

1. Install Node.js (LTS), which includes npm.
2. From this project folder, run `npm ci`.
3. Run `npm run dev` and open the local URL printed by Vite (normally `http://localhost:5173`).
4. Run `npm run lint` to check the source.
5. Run `npm run build` to create the production site in `dist`.
6. Run `npm run preview` to test the production build locally.

## Deploy

Connect this project to GitHub before importing it into a hosting provider. This workspace currently has no Git repository. If you already have a remote repository with history, preserve that history and use a normal pull/merge workflow; do not force-push or replace it. For a new empty repository:

```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repository>.git
git push -u origin main
```

### Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site > Import an existing project** and connect the repository.
3. Set the build command to `npm run build` and the publish directory to `dist`.
4. Deploy. Netlify will provide a public URL; add a custom domain from **Domain management** if desired.

### Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Select the Vite preset, set the build command to `npm run build` and the output directory to `dist`.
4. Deploy. Vercel will provide a public URL; add a custom domain from **Settings > Domains** if desired.

The profile image is stored in `public`. Add a real resume file there before exposing a resume download link. Certificate files can be added to `public/certificates` and are detected automatically. Project repository/demo URLs can be added to the project cards once available.
