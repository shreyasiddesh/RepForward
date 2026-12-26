# RepForward — Every Rep Moves You Forward

A social fitness app designed for beginners who want to stay consistent, train with friends, and build a lasting habit — without the pressure.

## What It Does

RepForward helps people who are just starting their fitness journey by making workouts feel approachable, social, and guilt-free:

- **Personalized plans** built from a few simple questions (fitness level, goal, available time)
- **Friend challenges** — invite friends, compete on leaderboards, and stay accountable together
- **Quick meal and mood logging** — no calorie counting, just awareness
- **Progress tracking** — streaks, milestones, and weekly views that celebrate small wins
- **Adaptive tone** — missed a day? No guilt. Just come back.

## Tech Stack

- **HTML5 + CSS3 + Vanilla JavaScript** — no frameworks, no build step
- **Progressive Web App (PWA)** manifest for mobile install
- **LocalStorage** for client-side state persistence
- **Google Fonts** (Manrope) — free alternative to Gilroy

## Design Theme

- Dark background (`#050706`) with lime accent (`#B7FF00`)
- Manrope font (bold headings, clean body text)
- Glass-style floating bottom navigation
- Cards with subtle borders (white at 9% opacity)
- Mobile-first layout — looks like a phone screen even on desktop

## How to Run

1. Open `index.html` in any browser — no server needed
2. For best experience, use Chrome DevTools mobile view (iPhone 14 Pro / 430×932)
3. Or simply open on your phone

No login, no installation, no API keys required.

## Project Structure

```
repforward/
├── index.html        # Main app (single page, multiple screens)
├── styles.css        # All styles — dark theme, lime accent
├── app.js            # App logic, state management, workout engine
├── manifest.json     # PWA manifest
└── README.md         # This file
```

## Key Design Decisions

1. **No framework** — keeps it simple, fast, and dependency-free
2. **Single HTML file with multiple views** — feels like a native app without routing complexity
3. **Personalized from the start** — 4-step setup creates a plan tailored to the user
4. **Social by design** — friend feed, challenges, and leaderboards are core, not add-ons
5. **Guilt-free UX** — the app never shames you for missing a day

## Credits

Built as part of the AI Product Intern Challenge — Round 2 (SKG Real Estate Developers LLP).

Design theme and color palette as specified in the challenge brief.
Font: [Manrope](https://fonts.google.com/specimen/Manrope) (open source, SIL Open Font License).
