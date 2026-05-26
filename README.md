# Hello Even — G2 "Hello World"

Minimal hello world app for Even Reality G2 AR glasses.

## What It Does

Displays **"Hello, Che 👋"** on the G2 lenses. Tap right temple (or R1 ring) to cycle through 3 greetings.

## Quick Start

### Prerequisites

- Node.js ≥20
- Even Reality G2 glasses paired with Even Realities companion app
- Laptop and phone on same Wi-Fi network

### Development Loop

```bash
# 1. Start dev server
npm run dev

# 2. In another terminal, generate QR code
npm run qr

# 3. Scan QR in Even Realities companion app
#    → App loads on glasses immediately
#    → Hot reload on code changes

# 4. Test
#    → Tap temple on glasses to cycle messages
#    → Or use buttons in phone UI
```

**That's it.** Edit `src/glasses.ts` → save → glasses reload instantly.

### Build for Distribution

```bash
# Package as .ehpk
npm run pack

# Upload hello-even.ehpk to hub.evenrealities.com
```

## Project Structure

```
hello-even/
├── src/
│   ├── glasses.ts      # G2 SDK integration (boot, render, input)
│   ├── main.ts         # Phone UI (start/next/stop buttons)
│   └── style.css       # UI styles
├── app.json            # Even Hub manifest (package id, permissions)
├── index.html          # Vite entrypoint
└── package.json
```

## Key SDK Calls

- `createStartUpPageContainer()` — boot UI (call once)
- `textContainerUpgrade({ text, style })` — push text to lens
- `window._listenEvenAppMessage` — receive temple/R1 input
- `shutdown()` — teardown on exit

## Customization

Edit `src/glasses.ts`:

```ts
const GREETINGS = [
  "Your custom message 1",
  "Your custom message 2",
  "Your custom message 3"
];
```

Save → glasses reload automatically in dev mode.

## Troubleshooting

**QR scan doesn't work**
- Ensure laptop and phone are on same Wi-Fi
- Regenerate QR after network changes: `npm run qr`
- Check laptop IP: `ipconfig getifaddr en0`

**Glasses don't update**
- Check BLE range (~10m between phone and glasses)
- Restart dev server: `npm run dev`
- Check Vite console for errors

**Build fails**
- Run `evenhub pack app.json dist -o hello-even.ehpk` manually
- Check app.json manifest syntax

## Next Steps

- Add bitmap rendering (SDK supports custom images)
- Integrate with real-time data APIs
- Add gesture controls beyond temple tap
- Deploy to Even Hub for distribution

## Resources

- [Even Hub SDK Docs](https://hub.evenrealities.com/docs)
- [Even Realities Developer Portal](https://hub.evenrealities.com)
- [G2 Hardware Specs](https://www.evenrealities.com/g2)
