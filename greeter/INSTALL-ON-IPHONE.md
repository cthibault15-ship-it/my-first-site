# Put the phrase app on your iPhone home screen

## What a PWA is, in one paragraph

A **PWA** (Progressive Web App) is a normal website that carries a few extra files so your phone treats it like an app. You get a home screen icon, it opens full screen without Safari's address bar, and it still works with no signal. No App Store, no Apple developer account, no fee. It's the same code as the website: change the site, and the app updates itself the next time it opens with signal.

Field analogy: the website is the well. The PWA files are the wellhead hookups that let you tie it into your own gathering system (your phone) instead of only reading it from the road.

## Install it (iPhone, Safari)

1. Open **Safari** (it must be Safari; on iPhone, Add to Home Screen for web apps runs through Safari).
2. Go to **https://cthibault15-ship-it.github.io/my-first-site/greeter/**
3. Tap the **Share** button (a square with an arrow pointing up). On iOS 26, if you don't see it at the bottom, tap the **three dots (...)** first, then **Share**.
4. Scroll down and tap **Add to Home Screen**. (If it's not in the list, tap **View More**.)
5. Make sure **Open as Web App** is turned on (iOS 26 shows this switch).
6. Tap **Add** (top right).

The amber pumpjack icon named **Phrases** shows up on your home screen. Tap it: no address bar, just the app. Turn on Airplane Mode and open it again to prove it works offline.

To remove it: press and hold the icon, then **Remove App**.

## The files that make this work

| File | What it does | Analogy |
|------|--------------|---------|
| `manifest.webmanifest` | The app's ID card: name, short name under the icon, colors, which icons to use, and "open full screen". | The nameplate on a piece of equipment. |
| `icons/` folder | The pictures. `apple-touch-icon.png` (180x180) is the one iPhone uses for the home screen. The 192 and 512 sizes are for Android and desktop Chrome. The "maskable" one has extra margin so Android can crop it into a circle. `favicon-32.png` is the tiny icon on the browser tab. | Decals for different sized equipment. |
| `sw.js` | The **service worker**: a small script that runs in the background, saves a copy of each app file, and hands those copies back when there's no internet. It tries the internet first, so you always get the newest version when you have signal. | A local historian that keeps the last good readings when the SCADA link drops. |
| New lines in `index.html` | Point to the manifest and icon, tell iPhone to open full screen, set the status bar color, and switch on the service worker. | Wiring the new equipment into the panel. |
| New lines in `greeter.css` | Push the top menu below the clock and battery icons when the app runs full screen. | Clearance so nothing sits under the handrail. |

## Good to know

- **Paths are relative.** Every file reference uses `./` or `../` instead of a full address, so the app works at `/my-first-site/greeter/` on GitHub Pages and on your own computer.
- **Offline needs one online visit first.** The service worker can only save files after it has downloaded them once.
- **Service workers only run on `https://` sites** (or on your own computer while testing). GitHub Pages is https, so you're covered. Double-clicking `index.html` from a folder still shows the app, just without offline mode.
- **Added a new file the app needs?** Add its name to the `FILES` list near the top of `sw.js`.
- **Icon not updating on your phone?** iPhone saves the icon when you add the app. Remove it from the home screen and add it again.
