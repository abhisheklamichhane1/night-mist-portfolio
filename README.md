# Abhishek Lamichhane — Field Notes Portfolio

This package is designed to be copied into the root of your existing `abhishek-lamichhane` Git repository. It does not contain or replace your `.git` directory.

## Included
- Bespoke editorial visual system: warm archive-paper surfaces, forest-ink sections, signal-orange accents, cartographic ring motifs and an asymmetric portrait-led homepage. Inspired by a personal field journal connecting Pokhara and Tasmania—not a generic neon developer template.
- Responsive navigation, hero feature panel, quick links, projects, about, skills, experience, education and contact sections.
- Space Impact: Endless with boss encounters, sectors, score, health, particles, keyboard and touch controls.
- Memory Matrix and Reflex Arena mini-games.
- Music Lounge with on-site keyword search across original browser-generated soundscapes: lo-fi study, rain, ocean, forest, heavenly clouds, sacred meditation and cosmic ambience. Audio is synthesized with the Web Audio API; no YouTube redirect, iframe or third-party player is used. Scenic backgrounds rotate with atmospheric VFX. This is an ambient soundscape library, not a licensed catalogue of commercial songs/artists.
- Google AdSense placements prepared for the website and arcade. Live ads require an approved AdSense account and real IDs.
- EmailJS contact form and GitHub Actions deployment workflow for the `master` branch.
- `public/CNAME` preserves `abhisheklamichhane.com.np`; custom-domain DNS should remain unchanged.

## Local development
```bash
npm install
npm run dev
```
Use the local URL printed by Vite. Do not open `index.html` directly or use Live Server for the React source.

## Production check
```bash
npm run build
npm run preview
```
Vite creates the production site in `dist/`.

## EmailJS
Create a local `.env.local` from `.env.example` and enter your EmailJS values. Never commit `.env.local`. For GitHub Actions, add repository secrets:
- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`

## AdSense
Ads are disabled until approved. Configure GitHub repository variables:
- `VITE_ADSENSE_ENABLED=true`
- `VITE_ADSENSE_CLIENT=ca-pub-...`
- `VITE_ADSENSE_SLOT_SITE=...`
- `VITE_ADSENSE_SLOT_GAME=...`

Do not use placeholder IDs as live ad IDs. Follow AdSense policies; ads are outside active gameplay.

## Deploy to existing GitHub Pages
1. Copy the contents of this folder into the root of your existing repository. Keep `.git` untouched.
2. Review existing files before replacing them. Keep `.env.local` local only.
3. Ensure GitHub Settings → Pages → Source is **GitHub Actions**.
4. Commit and push to the existing `master` branch:
```bash
git add -A
git status
git commit -m "Introduce Field Notes visual identity and preserve portfolio features"
git push origin master
```
The included workflow builds Vite and deploys `dist/`. Keep the existing custom domain setting and DNS records.

## Important
The archive is source-ready but must be installed and built locally before deployment. The JSX files were syntax-checked, but a full Vite production build could not be run in this environment because dependency installation timed out. Ambient audio starts only after the visitor presses Play because browsers block autoplay. The Music Lounge searches its built-in soundscape presets; commercial song/artist search would require a licensed music catalogue/API and is not included. Scenic photographs are loaded from Unsplash, so those images require an internet connection.


## Nepal & Tasmania photo gallery

The Places section includes Pokhara/Mahatgauda context, Phewa Lake and Himalayan views, plus Cradle Mountain, Hobart/kunanyi and Bay of Fires. See `PHOTO-CREDITS.md` for source links and licence notes. Mahatgauda is marked by its locality coordinates; wider Pokhara photos are not mislabelled as exact street-level Mahatgauda images.
