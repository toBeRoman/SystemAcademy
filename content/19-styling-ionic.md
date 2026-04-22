---
id: 19
rank: C
week: 4
day: MAY 8
title: Styling React & Ionic Intro
desc: Tailwind for speed, Ionic for mobile. The Beens stack begins.
reward: 600
---

## LESSON

### Tailwind CSS — Utility Classes

Instead of writing CSS, you compose utility classes directly in JSX:

```
<button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">
  Join Plan
</button>
```

- Every utility is predictable (spacing scale, color palette)
- Responsive prefixes: `md:text-lg`, `sm:hidden`
- No context switching between .css and .jsx files

### Ionic — Mobile UI Components

Ionic React gives you native-feeling mobile components out of the box: lists, cards, buttons, headers, modals. It all looks right on iOS AND Android.

```
import { IonPage, IonHeader, IonContent, IonCard } from '@ionic/react';

<IonPage>
  <IonHeader>...</IonHeader>
  <IonContent>
    <IonCard>...</IonCard>
  </IonContent>
</IonPage>
```

### Capacitor — Turning Web into Native

Ionic apps run in a regular browser AND inside a native shell called Capacitor. Capacitor wraps your React code in a WebView and gives you access to native APIs (camera, push notifications, biometrics).

> **BEENS CONTEXT:** the Beens mobile app is React + Ionic + Capacitor. One codebase, runs as iOS, Android, AND a PWA. Same React components you're learning now power the real app.

## TRIAL

```question
Q: In Tailwind, what does `px-4 py-2` mean?
A) 4px padding left/right, 2px top/bottom
B) Padding on x-axis scale 4, padding on y-axis scale 2 (spacing units)
C) Margin 4 and 2
D) Position 4 columns, 2 rows
Answer: B
Why: Tailwind's spacing scale (1=0.25rem, 4=1rem, 8=2rem...). px-4 = padding-left and padding-right of scale 4.
```

```question
Q: What is Capacitor's role in an Ionic app?
A) A CSS framework
B) A bridge that packages your web app as a native iOS/Android app with access to native APIs
C) A state management library
D) A testing tool
Answer: B
Why: Capacitor wraps a WebView around your React code and provides plugins to access camera, storage, push, etc.
```

```question
Q: Why does Beens use Ionic React instead of plain React Native?
A) Ionic is newer
B) Ionic shares web skills — one codebase runs as web AND native, and uses standard React
C) React Native is deprecated
D) Ionic is required for iOS
Answer: B
Why: Ionic reuses standard web tech (React + HTML + CSS). Web developers are instantly productive. React Native has its own components and rendering.
```

```question
Q: What does `md:text-lg` mean in Tailwind?
A) text-lg on all screens
B) text-lg only on medium screens and up
C) text-lg only on mobile
D) Marks it as important
Answer: B
Why: Tailwind uses mobile-first breakpoints. `md:` applies at ≥768px. Base classes apply below that.
```

```question
Q: What's true about IonPage / IonHeader / IonContent?
A) They're just styled divs
B) They participate in Ionic's navigation lifecycle and responsive layout — always use them as the outer structure
C) They're optional
D) They only work on iOS
Answer: B
Why: Ionic's layout components wire into page transitions, safe-area insets, and routing. Use them as the scaffolding for every screen.
```

## MISSION

### FIELD MISSION — Ionic Plan Search

- [ ] Install Tailwind in your Vite React project (`https://tailwindcss.com/docs/installation`)
- [ ] Restyle your Day 18 Plan Search using Tailwind utilities
- [ ] Spin up a new Ionic React project: `npm create ionic@latest -- --type=react`
- [ ] Rebuild the Plan Search using IonPage, IonHeader, IonContent, IonCard, IonList, IonSearchbar
- [ ] Run it in the browser — view in iOS and Android emulated modes (DevTools device toolbar)
- [ ] Commit both projects
