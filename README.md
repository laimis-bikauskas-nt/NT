# Laimis Bikauskas — NT brokerio svetainė

Vite + React + Tailwind projektas.

## Kaip paleisti lokaliai
1. Atsisiųsk šį projektą (arba `git clone` iš GitHub).
2. Terminale:
   ```bash
   npm install
   npm run dev
   ```
3. Naršyklėje atverk adresą, kurį parodys terminalas (pvz. http://localhost:5173).

## Deploy į GitHub + Vercel
1. Sukurk naują repo GitHub (pvz. `laimis-bikauskas-nt`).
2. Įkelk visus šio projekto failus.
3. Vercel'e: **Add New → Project → Continue with GitHub** → pasirink repo → **Deploy**.

## Pakeisk portreto nuotrauką
Faile `src/App.jsx` susirask:
```js
const profileImg = "https://placehold.co/800x1000/png?text=Laimis+Bikauskas";
```
Pakeisk į TAVO **viešą nuorodą** (pvz. Google Drive „Anyone with the link“, Imgur ir pan.).

## Pastabos
- Tailwind konfigūracija jau įtraukta (`tailwind.config.js`, `postcss.config.js`, `src/index.css`).
- Jei norėsi, pridėsiu daugia-kalbystę, realių objektų sąrašą ir siunčiamą kontaktinę formą.
