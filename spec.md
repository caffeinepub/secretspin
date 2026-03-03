# SecretSpin – Truth or Dare

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Animated 3D spinning bottle on home screen using Three.js / React Three Fiber
- Truth or Dare game with 3 modes: Normal, Party, Extreme (with 18+ toggle)
- Player management: add/remove players, random spin-based selection
- Truth and Dare question banks per mode (Hindi + English language support)
- Anonymous Confession section: submit secrets, upvote confessions, admin moderation
- Custom Dare Creator: create and save custom dares (cloud synced via backend)
- Leaderboard with XP reward system and weekly top player
- Referral code system: unique code per user, unlock premium dares after 5 referrals
- "Founding Player" badge for early users
- In-app dare streak reward system
- Language switcher: English, Hindi, Bengali, Tamil, Telugu
- Share dare result (copy link / text)
- User authentication (guest login supported)
- Dark neon theme with glassmorphism cards

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan

### Backend (Motoko)
- User profiles: principal-based identity, XP, streak, referral code, badge, language preference
- Truth/Dare question storage per mode and language
- Anonymous confessions: submit, upvote, admin delete/approve
- Custom dares: CRUD per user
- Leaderboard: weekly XP ranking
- Referral tracking: record referrals, unlock premium after 5

### Frontend (React + TypeScript)
- Home screen with React Three Fiber 3D bottle spin animation
- Player setup screen (add player names)
- Spin result screen with selected player display
- Truth/Dare card screen with mode selector and language toggle
- Anonymous Confession feed with upvote + submit form
- Custom Dare Creator page
- Leaderboard page
- Profile page: XP, streak, badge, referral code
- Language settings panel
- Dark neon purple/blue glassmorphism theme throughout
- Mobile-first responsive layout
