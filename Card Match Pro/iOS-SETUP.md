# Card Match Pro — iOS App Setup

This project has been wrapped with **Capacitor**, which generates a real native
Xcode project (`ios/App/App.xcodeproj`) that loads your React app in a native
WebView shell. You need a Mac with Xcode to build and run it.

## Prerequisites (on your Mac)

1. **Xcode** (free, from the Mac App Store) — 15+ recommended
2. **Node.js** 18+ — https://nodejs.org
3. **CocoaPods** — install via: `sudo gem install cocoapods`

## First-time setup

```bash
# 1. Unzip this project and cd into it
cd "Card Match Pro"

# 2. Install JS dependencies
npm install

# 3. Install native iOS dependencies (CocoaPods)
cd ios/App
pod install
cd ../..
```

## Open in Xcode

```bash
npx cap open ios
```

This opens `ios/App/App.xcworkspace` (use the `.xcworkspace`, not `.xcodeproj`,
once CocoaPods has run). From there:

1. Select a Simulator (e.g. iPhone 15) from the device dropdown at the top
2. Press **Cmd+R** (or the ▶️ Run button) to build and launch

## Making changes to the app

Whenever you edit the React/TypeScript source (`src/`), rebuild the web
bundle and re-sync it into the native project:

```bash
npm run build
npx cap sync ios
```

Then re-run from Xcode. You don't need to re-add the platform — `cap sync`
just copies the fresh `dist/` output into the native shell and updates any
Capacitor plugins.

## Running on a real iPhone

1. Plug in your iPhone, trust the computer
2. In Xcode, select your device instead of a Simulator
3. Under **Signing & Capabilities** (App target), select your Apple ID as the
   Team (free personal Apple ID works for local testing; App Store
   distribution requires a paid Apple Developer account — $99/yr)
4. Press Run

## App icon & launch screen

A custom app icon and launch screen (matching the app's indigo/purple/cyan
card-match branding) are already generated and dropped into:
- `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png`
- `ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732*.png`

You should see them immediately in Xcode. Feel free to swap either out later
with your own design — same filenames, same sizes (1024×1024 icon, 2732×2732
splash).

## Before submitting to the App Store

A few things worth doing first, since this is currently a demo-quality build:
- Set a permanent bundle identifier if `com.cardmatch.app` isn't yours to keep
  (edit in Xcode under the App target → General → Bundle Identifier, and it
  should also match `appId` in `capacitor.config.ts`)
- Review Apple's guidelines for financial apps — since this recommends
  financial products, expect App Review scrutiny around disclosures,
  affiliate links, and data handling

## What's native vs. web here

Everything you see (wizard, catalog, comparer, calculator, chat) is still
your React app, rendered in a native WebView (`WKWebView`) inside a real
iOS app shell. This is a legitimate, App-Store-shippable approach used by
many production apps — it is not a "fake" native app. If you later want
true native screens, gestures, or performance-critical UI, Capacitor
supports incrementally adding native plugins or native view controllers
alongside the web content.
