# Memopop

[Play Memopop](https://herico.github.io/memopop/) or download `index.html` and open it in a modern browser. All fifteen games run without a build step or external assets.

## Languages

Choose **English**, **Español** or **Français** from the language menu in the dashboard header. The app starts with the first supported language in the browser’s preferences and falls back to English. A manual selection is saved in this browser. Progress, scores and awards are shared across languages.

## Play

- **Home** offers a daily workout of five games, including a listening game. Each finished game saves your place for the day.
- **Games** lets you filter the library by visual, number and audio challenges.
- **Stats** shows the last seven days, overall results and personal bests by difficulty.
- **Awards** tracks nine milestones. Complete any game to count a day toward your streak.

Use the moon or sun for theme settings, the speaker to toggle sound and the focus button during play to hide distractions. Tap **?** for the current game's instructions.

Beginner allows self-paced study. Medium and Advanced hide study boards after 10 and 5 seconds respectively. Matching games time the second card selection. Sequence games use longer patterns and faster playback. Changing difficulty restarts the game.

## Scoring and storage

Each finished game has eight successful pairs or rounds. Accuracy is eight divided by the total number of attempts. The score combines up to 900 points for accuracy and up to 100 for speed, then applies a multiplier of 1, 1.25 or 1.5 for Beginner, Medium or Advanced.

Results and preferences use local storage in the current browser. There is no account or cloud sync. Clearing site data removes the history. When storage is unavailable, progress lasts only until reload. Share buttons use the device share menu or offer a copyable score and game link.

## Development

Edit the inline CSS, SVG and JavaScript in `index.html`. For testing with persistent storage, serve the repository with `python3 -m http.server 4182` and open `http://localhost:4182/`. GitHub Pages serves the root of the `gh-pages` branch.

The embedded Fredoka font is distributed under the SIL Open Font License in OFL.txt.

## Install on mobile

Open https://herico.github.io/memopop/ and tap **Install Memopop**. In Android Chrome, use the install prompt or the menu’s **Add to Home screen** option. In Safari on iPhone or iPad, choose **Share → Add to Home Screen**, enable **Open as Web App** if offered and tap **Add**.

Launch once online to let the service worker cache the app. Offline access depends on the device retaining site data. Installed apps may have separate local progress from browser tabs. Installation requires HTTPS or localhost. Bump the cache version in sw.js when changing icons or the manifest.

For each release, increase the three-part version in the HTML version meta tag. Settings shows the current version and checks for updates. Open sessions check on launch, reconnect, foreground and every 15 minutes while visible.
