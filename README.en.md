# About

*日本語版: [README.md](README.md)*

- I build across frontend and backend. I started in infrastructure and web development in 2013, then expanded into iOS, Android, and Go / Firebase backends.
- iOS lead at TVer, one of Japan's largest free ad-supported streaming services. I rebuilt the playback stack with The Composable Architecture, work on the ad integration around it, and supported streaming of the Milano Cortina 2026 Winter Olympics.
- At Voicy I brought the recording app in-house from an outsourced team, reaching 80%+ test coverage on new modules and cutting post-release bug reports by roughly 40%.
- On my own I ship several apps, including Simple Voice Recorder, Voice Narrator, ClipKit and Festory — along with the Go / Firebase backends and on-device AI behind them.
- In my own apps, I also design measurement and analyze usage and product changes. I use the findings to decide what to improve next, keeping data gaps and reporting conditions in view.
- Five talks at iOSDC Japan (2020–2026). I help organize Swift愛好会 (Swift Lovers) and have volunteered as DroidKaigi staff.

## Timeline

- **2025/01 - Present** TVer — iOS lead — video playback (TCA) and ad integration
- **2025 - 2026** New personal apps — ClipKit, Speedmeter, Slumber and Festory
- **2021/12 - 2024/12** Voicy — iOS engineer & team lead — in-housing and re-architecting the recording app
- **2019/04 - 2021/11** CBCloud — Mobile engineer → team lead on PickGo / SmaRyuTruck
- **2018/02 - 2019/03** Lifesports — Mobile apps for a sports matching service
- **2013/09 - 2018/02** AP Communications — Started as a network engineer, then moved into web and business systems

## Tech stack

- **iOS**: Swift, SwiftUI, UIKit, TCA, Combine, CoreData / SwiftData, CloudKit, WidgetKit, Live Activities, App Intents, HealthKit
- **Android**: Kotlin, Jetpack Compose, Room, WorkManager, ExoPlayer
- **Audio & Video**: AVFoundation / AVPlayer, Core Audio, Speech, Agora SDK
- **Backend**: Go, Cloud Run, Firebase Functions, Firestore, Supabase, Rails, Laravel
- **AI**: Gemini API, Claude API, WhisperKit, MLX Swift, Foundation Models, Claude Code
- **CI/CD & Ops**: GitHub Actions, fastlane, Xcode Cloud, Crashlytics, RevenueCat, AdMob

## What I do best

- Frontend through backend — I build iOS, Android and web interfaces, along with the APIs and data services behind them, considering both the user experience and day-to-day operations.
- Measurement and analysis — I design measurement around product questions, analyze usage and evaluate changes, checking data gaps and reporting conditions before deciding what to improve.
- Development through iteration — I draw on video and audio streaming work and on designing, shipping and running my own apps to build, learn and improve in small steps.

# Output

## Talks

- “Preserving iOS architecture and the human role in the AI era” at iOSDC Japan 2026
  [Speaker Deck](https://speakerdeck.com/techtver/iosdc2026)
- “Core Audio” at iOSDC Japan 2024
  [Details](https://fortee.jp/iosdc-japan-2024/proposal/8c6f01d9-8fd3-4d5e-afef-f29d561f3c39)
- “Everything behind audio broadcasting on iOS” at iOSDC Japan 2022
  [Details](https://fortee.jp/iosdc-japan-2022/proposal/ee2ab807-9053-4779-84f9-ec9951f7cfc0)
- “How to replace an existing native app with Flutter” at iOSDC Japan 2021
  [Details](https://iosdc.jp/2021/) / [Speaker Deck](https://speakerdeck.com/entaku/pickgo-for-partnerfalseyi-xing-fang-fa-karaxue-hu-ji-cun-falseneiteihuahuriwoflutterherihureisusurufang-fa)
- “Becoming an iOS OSS contributor through the DroidKaigi official app” at iOSDC Japan 2020
  [Details](https://fortee.jp/iosdc-japan-2020/proposal/c3c70224-08cf-48d7-b5e5-a3d4589737fa) / [Speaker Deck](https://speakerdeck.com/entaku/droidkaigifalsegong-shi-ahuriteshi-meru-iosahuriosskomitutahefalsedao)
- “Understanding Vue / Vuex architecture, completely” at Vue.js Architecting Meetup
  [Details](https://cw-engineers.connpass.com/event/146975/) / [Speaker Deck](https://speakerdeck.com/entaku/vue-vuex-falseakitekutiyawan-quan-nili-jie-sita)

## Community

- **Swift愛好会 (Swift Lovers)** Organizer
  Organizer of a Japanese Swift community with 2,200+ engineers, running meetups once or twice a month.
  [Swift愛好会 (Swift Lovers)](https://love-swift.connpass.com/)
- **DroidKaigi** Staff
  Staff member of DroidKaigi, the largest Android developer conference in Japan.
  [DroidKaigi](https://droidkaigi.jp/)

[![trophy](https://github-profile-trophy.vercel.app/?username=entaku0818&theme=light)](https://github.com/entaku0818)

## Experience

### TVer (Jan 2025 - Present)

[TVer Website](https://tver.jp/)

#### Project overview

iOS lead engineer at TVer, one of Japan's largest free ad-supported streaming services, working on the video playback experience and the ad integration around it.

#### Highlights

**Video playback and ad monetization**

- Work on player features for both live and on-demand streaming, including the ad integration layer around playback
- Replaced playback-related code with The Composable Architecture, improving maintainability and testability

**Large-scale live event delivery**

- Delivered the streaming experience for the Milano Cortina 2026 Winter Olympics, including a dedicated top screen and event UI
- Built reusable player modules covering both live and VOD playback under a hard, externally fixed deadline

**CI with Xcode Cloud**

- Tests existed but there was no CI. Introduced Xcode Cloud so every pull request runs automated tests and build verification
- Stabilized the development cycle for the whole iOS team

**Onboarding redesign**

- Rebuilt the walkthrough flow so new users understand the app immediately

#### Tech stack

- Language: Swift
- Frameworks: SwiftUI / UIKit / Combine / TCA
- Playback: AVFoundation / AVPlayer
- CI/CD: Xcode Cloud

### Voicy (Dec 2021 - Dec 2024)

[Voicy Website](https://voicy.jp/)

#### Project overview

iOS engineer and team lead at Voicy, an audio streaming platform. As the owner of the recording app for creators, I led the move from outsourced development to an in-house team, the architecture overhaul, and new feature development.

#### Highlights

**In-housing development and rebuilding code quality**

- The app had been outsourced since the company's founding, had no unit tests, and relied on manual QA to catch bugs
- Introduced a multi-module architecture and reached 80%+ test coverage on new modules
- Drove incremental refactoring with four iOS/Android engineers without pausing feature work, cutting post-release bug reports by about 40%

**Collaborative recording**

- Designed and built a feature that lets creators record together remotely
- Introduced agile practices, reviewing increments weekly with the PdM and running mid-development validation with five creators
- 100+ creators adopted collaborative recording after launch

**Live broadcasting**

- Implemented real-time audio broadcasting on both iOS and Android using Agora
- Built the creation, start and scheduling screens from scratch, including pre-broadcast checks for network state and permissions
- Enabled low-latency delivery and listener participation for two-way communication

**Backend (Go) API development**

- Designed and implemented the session API for collaborative recording with OpenAPI
- Built the live broadcasting database and its APIs around Agora
- Developed the APIs for room admission, rejection and exit flows

**Android work**

- Designed and implemented creator-only comment display and control, including broadcast-type detection
- Migrated the Android recording app's UI components to Material 3

**Hiring**

- Ran first-round engineering interviews, assessing both technical skill and culture fit
- Contributed to three hires that strengthened the team

#### Tech stack

- Languages: Swift / Kotlin / Go
- Frameworks: SwiftUI / UIKit / RxSwift / Jetpack Compose
- Audio & streaming: AVFoundation / Agora SDK / ExoPlayer
- Architecture: Multi-module / MVVM
- Other: XCTest / GitHub Actions

### CBCloud (Apr 2019 - Nov 2021)

[CBCloud Website](https://cb-cloud.com/)

#### Project overview

Worked on PickGo, a delivery matching platform, and SmaRyuTruck, a SaaS for freight carriers. Moved from mobile engineer to team lead, contributing on both development and customer-facing work.

#### Highlights

**Team lead on the SmaRyuTruck launch**

- Volunteered to take over as team lead partway through the project
- Coordinated development priorities and bridged stakeholders while the CEO acted as product owner
- Visited customers directly to understand real logistics operations and fed those findings into product requirements
- Built the [freight delivery request page](https://pickgo.town/)

**Rebuilding the PickGo team**

- After a wave of departures I was the only remaining developer on the product
- Got up to speed on the existing codebase and business flows quickly enough to keep shipping
- Delivered the [JAL air freight integration](https://press.jal.co.jp/ja/release/202103/005969.html) alone, from requirements to release
- Implemented dynamic delivery pricing that responds to seasonal demand

**Hiring**

- Ran first-round engineering interviews

#### Deliverables

- [SmaRyuTruck](https://smaryu.town/truck/) - SaaS for freight carriers
- [PickGo](https://pickgo.town/) - Delivery matching platform
- [Shopping proxy service](https://pickgo.town/consumer/shopping)

#### Tech stack

- Mobile: Swift / Kotlin
- Frontend: Nuxt.js
- Backend: Rails

### Lifesports (Feb 2018 - Mar 2019)

[Lifesports Website](https://lifesports.jp/)

#### Project overview

Mobile app development for a sports matching service, focused on feature improvements for user growth and a new community feature.

#### Highlights

- Improved existing features and UI/UX to grow the user base
- Designed and implemented a community feature connecting sports enthusiasts

#### Tech stack

- Mobile: Swift / Kotlin
- Backend: Laravel

### AP Communications (Sep 2013 - Feb 2018)

[AP Communications Website](https://www.ap-com.co.jp/)

#### Project overview

Started my career at a network-focused SIer, covering everything from infrastructure to application development after moving to the development division.

#### Highlights

- Operated and maintained a network authentication system for a major Japanese enterprise
- Joined a large-scale system replacement project, handling infrastructure setup through migration
- After moving to the development division, maintained and replaced systems for education and entertainment businesses

#### Tech stack

- Backend: Java (Spring) / PHP (Laravel)
- Database: MySQL
- Infrastructure: Network design & operations

## Side Projects

### ishin — Mobile Engineer (Jul 2025 - Mar 2026)

Contributed to ishin, a voice talk room service where AI avatars can join conversations. Worked across three areas: the mobile app, the backend API and the web front end.

**Highlights**

- Built talk room join UI, ripple animations and AI avatar selection in React Native (Expo SDK 52)
- Designed AI avatar badges, auto-response triggers and a message display queue system
- Implemented follow and block features on both the mobile app and the API
- Built event tracking for room joins and creations via Firebase Analytics and BigQuery
- Handled App Store submission work: App Tracking Transparency, GIF compression and EAS build size optimization
- Optimized OGP image generation in ishin-web (Next.js): 6.6x faster (11s → 1.75s) via font and memory caching
- Developed heartbeat, BigQuery sync and AI avatar management endpoints in the Go backend

**Tech stack:** React Native / Expo / TypeScript / Go / Next.js / Firebase / BigQuery / Auth0 / EAS

### linq — iOS Engineer (Apr 2023 - Apr 2024)

[linq Website](https://linq.co.jp/)

Joined iOS development for whoo, a location sharing app.

**Highlights**

- Drove the incremental migration from UIKit to SwiftUI
- Built new features for sending stamps to friends on the map, and messaging
- Implemented interactive animations that encourage user-to-user interaction

**Tech stack:** SwiftUI / UIKit / MapKit / CoreLocation / Core Animation

### SOXAI Healthcare App (Nov 2022 - Mar 2023)

[SOXAI Website](https://soxai.co.jp/)

Joined mobile development for a healthcare app.

**Highlights**

- Developed with [Quasar](https://quasar.dev/), a cross-platform framework
- Designed and implemented the graph screens visualizing health data

### nossa360 — Android Engineer (Apr 2020 - Mar 2021)

[nossa360 Website](https://lp.nossa360biz.com/)

Android development for nossa360, a 360-degree camera app for the construction and real estate industries.

**Highlights**

- Implemented 360-degree capture using the Camera2 API
- Improved app performance through image processing optimization
- Refined the UI/UX for use on construction sites

**Tech stack:** Kotlin / Camera2 API / Image processing

## Personal Apps

### Simple Voice Recorder (iOS / Android)

*A voice recorder that starts with one tap*

A voice recorder built around one-tap recording. The iOS app supports WAV / AAC recording, A–B repeat, playback speed control and iCloud sync, with Gemini AI transcription and AI meeting notes to help review recordings. I also build and maintain the Android app.

**Highlights**

- Rated 4.2 from 214 ratings on the Japanese App Store (October 22, 2026)
- Both the iOS and Android apps built and maintained solo

**Tech stack:** Swift / SwiftUI / AVFoundation / CloudKit / Kotlin / Android Jetpack / Room / WorkManager

[App Store](https://apps.apple.com/us/app/simple-voice-recorder-audio/id6443528409) / [Google Play](https://play.google.com/store/apps/details?id=com.entaku.simpleRecord)

### ClipKit — Clipboard Manager (iOS)

*Keeps watching the clipboard, even in the background*

A clipboard manager that uses Picture in Picture to keep saving clipboard history in the background. It handles text, images and URLs, with text search inside images, automatic categories, snippets and iCloud sync. History is accessible from widgets and a custom keyboard; Pro also adds CSV / Markdown export and recovery of deleted entries.

**Highlights**

- Background monitoring built on Picture in Picture
- Text search inside images, snippets and iCloud sync
- Pro available as a subscription or a lifetime purchase

**Tech stack:** Swift / SwiftUI / TCA / AVKit (PiP) / CloudKit / WidgetKit / Keyboard Extension / RevenueCat

[App Store](https://apps.apple.com/jp/app/id6759832862)

### Voice Narrator (iOS)

*Listen to PDFs, books and web articles*

A reading app for text, PDFs, EPUB books, web articles and scanned documents. Standard voices support reading highlights and offline playback, with adjustable speed, pitch and a pronunciation dictionary. Character voices such as Zundamon are also available, with speech generated on a server.

**Highlights**

- Seven input sources, including PDF, EPUB and web articles
- Standard voices generated on device; character voices on a server

**Tech stack:** Swift / SwiftUI / AVFoundation / Speech / Core Audio

[App Store](https://apps.apple.com/jp/app/id6478449537)

### Simple Transcription (iOS)

*Recordings and meeting notes, as text*

A Japanese transcription app using Apple speech recognition, with live and post-recording transcription and imports from audio files, video files and URLs. On devices that support Apple Intelligence, AI Notes generates summaries and action items from transcripts entirely on device.

**Highlights**

- AI Notes generates summaries and action items entirely on device

**Tech stack:** Swift / SwiftUI / Core ML / Speech / Natural Language

[App Store](https://apps.apple.com/jp/app/id6504149514)

### Slumber — Sleep & Alarm (iOS)

*Scores your sleep so you wake up well*

A sleep tracking app with a smart alarm based on sunrise time, movement and screen brightness, plus AlarmKit alarms. It provides morning sleep scores, weekly reports and lock screen widgets. Sleep data can now be saved to Apple Health, and Premium adds trend charts for 30 days, 90 days and all time.

**Highlights**

- AlarmKit alarms that ring through silent mode
- Wake-up timing from CoreMotion, CoreLocation and screen brightness

**Tech stack:** Swift / SwiftUI / AlarmKit / CoreMotion / CoreLocation / HealthKit / WeatherKit / WidgetKit

[App Store](https://apps.apple.com/jp/app/id6770225144)

### Festory — Concert & Setlist Log (iOS)

*A log of every festival, setlist included*

An app for logging festivals and concerts, with setlists, encores, wishlists and lineups for major Japanese festivals. It now prioritizes festivals featuring favorite artists and shows a ticket-style countdown to upcoming events. I also built its Go API and landing page, running on Cloud Run and Vercel.

**Highlights**

- iOS app, Go API and web all designed and operated solo

**Tech stack:** Swift / SwiftUI / Go / Cloud Run / React / Vite / Firebase

[App Store](https://apps.apple.com/jp/app/id6763427429)

# More

- More about me  
  [personal.en.md](personal.en.md)
