# Rural Healthcare Platform

A Next.js 14 web application for rural healthcare management with patient, doctor, and pharmacy dashboards.

## Features

- **Landing Page**: Three large, accessible buttons for Patient, Doctor, and Pharmacist
- **Patient Dashboard**: Record voice messages and initiate video calls with doctors
- **Doctor Dashboard**: View patient requests, listen to audio messages, and send prescriptions
- **Pharmacy Dashboard**: View prescriptions and mark them as delivered (with flash delete functionality)

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Lucide-react (Icons)
- MediaRecorder API (for audio recording)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Design

- High-contrast color scheme (Blue/White/Green) for accessibility
- Large buttons optimized for rural users
- Mobile-friendly responsive design
- Medical-themed UI with clean aesthetics

## How It Works

1. **Patient** records a voice message which is stored in localStorage
2. **Doctor** views incoming requests, listens to audio, and sends prescriptions
3. **Pharmacy** receives prescriptions and can mark them as delivered
4. When marked as delivered, medication details are flash deleted, keeping only patient ID and timestamp
