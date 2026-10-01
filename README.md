# Fortune's Weave Recruits

A planner for recruiting units across the four Flame Lord paths in Part I of _Fire Emblem: Fortune's Weave_. Mark who joins on each path, see who's still missing, and check each unit's Support and Renown requirements at a glance.

https://github.com/user-attachments/assets/17515de2-503e-421c-8904-870da3b8efa4

## How to use

### 1. Pick a lord

Choose the path you're planning from the lord tabs at the top. The highlighted banner is the one you're editing.

![Lord tabs, with the selected one shown as a banner](src/assets/help/step-1.webp)

### 2. Mark recruits

On each unit card, choose **Main** for units you'll mainly use on this path, or **Sub** for units you only recruit for completion. Click the same button again to clear it.

![Unit cards with Main and Sub buttons](src/assets/help/step-2.webp)

### 3. Check recruit status

Faded cards are units you've already recruited on another path. The small lord portraits in the card's corner show which path they're on, with a gold bar for Main and a blue bar for Sub.

![A faded card showing the lord it was recruited under](src/assets/help/step-3.webp)

### 4. Review your team

**Recruited Units** lists everyone you've planned for each path. From there you can:

- Click a **Main** / **Sub** tag to switch that unit.
- Click **✕** to remove a unit from a path.
- Drag a unit to another lord's list to move it there (desktop only).

![The recruited lists for each lord](src/assets/help/step-4.webp)

### More

- **Filter and sort** the unit list, or **search** by name. Switch to the compact view for a denser list.
- **Export** saves your plan as a JSON file; **Import** loads one back, e.g. on another device.
- Your plan is saved in the browser automatically.
- The **?** button in the header opens this guide inside the app, and the theme button switches light and dark mode.

## Development

Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev      # start the dev server
bun run build    # type-check and build to dist/
bun run lint
```

To regenerate media from the built app:

- `bun run capture:help` rebuilds the "How to use" screenshots in `src/assets/help/`. Needs Google Chrome, ImageMagick and `cwebp`.
- `bun run record:demo` records `demo.mp4`. Needs Google Chrome and ffmpeg.

## Credits

Recruitment data from the [Game8 recruitment guide](https://game8.co/games/Fire-Emblem-Fortunes-Weave/archives/620957).

Project is created as a tool for personal use only. I do not own any assets, trademark and any data in-game. All rights belong to Nintendo and original owner.
