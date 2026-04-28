# WhatNOW - Smart Decision Maker

WhatNOW is a mobile-first, AI-native decision-making application built with Next.js, Framer Motion, and Capacitor. It helps you settle dilemmas by calculating scores based on multiple weighted factors like budget, urgency, and specific use cases.

## ✨ Features

- **Dynamic Decision Flow**: Custom titles and trending topic shortcuts.
- **Weighted Scoring Engine**: Calculates the best choice based on your priorities.
- **Glassmorphic UI**: Premium dark-mode design with smooth animations.
- **Mobile Ready**: Built-in Capacitor support for Android and iOS.
- **Web Share API**: Share your winners directly with friends.
- **Local History**: Keep track of all your past decisions.

## 🚀 Getting Started

### Web Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Mobile (Android)
This project is already configured for Android Studio.
1. Build the static site:
   ```bash
   npm run build
   ```
2. Sync with Android project:
   ```bash
   npx cap sync
   ```
3. Open the `android` folder in Android Studio and build your APK.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15+, React 19, Tailwind CSS
- **Animations**: Framer Motion
- **Native Bridge**: Capacitor 7
- **Design System**: Custom Glassmorphism

## 📝 License
MIT
