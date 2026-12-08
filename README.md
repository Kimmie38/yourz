# Birthday PWA (Next.js)

## Edit
- `lib/config.js`: her name, your nicknames, passwords, hint, gift messages, secret codes, letter, songs, photos.
- Songs go in `public/songs/` named: perfect.mp3, i-can-treat-you-better.mp3, marry-you.mp3, just-the-way-you-are.mp3
- Photos go in `public/photos/`, then list them in `CONFIG.photos`.

## Run
npm install
npm run dev          # test at http://localhost:3000
npm run build        # creates the `out/` folder (static site)

## Host (needs https for install)
- Vercel: push to GitHub, import the repo, deploy (zero config).
- Or drag the `out/` folder onto https://app.netlify.com/drop

## Install on her phone
Open the link, then iPhone: Share > Add to Home Screen. Android: menu > Install app.
