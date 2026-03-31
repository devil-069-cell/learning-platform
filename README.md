# Learning Platform

A decentralized e-learning application built on the Stellar blockchain using Soroban smart contracts. Create courses, enroll students, track completion progress, and leave ratings — all secured on-chain.

## Features

- 🎓 **Create Courses** - Instructors can register courses with a title, description, category, capacity, and price stored on-chain
- 🧑‍🎓 **Enroll Students** - Students can enroll in any active course using their Stellar wallet address
- ✅ **Track Progress** - Mark course completion for individual students directly through the smart contract
- ⭐ **Rate & Review** - Enrolled students can submit 1–5 star ratings for completed courses
- 🔍 **Course Directory** - Fetch individual course details or list all registered courses from the blockchain
- 🔐 **Wallet-Gated Access** - Connect via Freighter wallet; the full dashboard unlocks only after wallet authentication
- ⚡ **Stellar Soroban Powered** - All state changes are submitted as signed transactions on Stellar Testnet


## Screenshots

### Landing Page
![Landing Page](./screenshots/screen1.png)

### Dashboard
![Dashboard](./screenshots/screen2.png)

## Tech Stack

- **Frontend**: React 19 + Vite (no Tailwind — vanilla CSS with glassmorphism design)
- **Blockchain**: Stellar SDK v14 + Soroban Smart Contracts (Rust)
- **Wallet**: Freighter Wallet API v6 (`@stellar/freighter-api`)
- **Network**: Stellar Testnet (`soroban-testnet.stellar.org`)
- **App Architecture**: Two-page SPA — `Landing` (wallet connect) → `Profile` (course dashboard)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Connect your Freighter wallet and start managing records on the blockchain!

## Contract Address

```
https://stellar.expert/explorer/testnet/contract/CBGLSVEYEX6DROH32T47WGLYLR7ROH4SXQOLOZLI5F674X4V7MPJCU7N
```