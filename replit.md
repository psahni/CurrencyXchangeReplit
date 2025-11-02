# Currency Converter App

## Overview
A Next.js-based currency conversion application that provides live exchange rates for converting between different currencies. Built with TypeScript, React, and Tailwind CSS.

## Purpose
Enable users to convert between 25+ major world currencies using real-time exchange rates from a reliable API source.

## Current State
- **Status**: Fully functional MVP
- **Last Updated**: November 2, 2025

## Recent Changes
- Initial project setup with Next.js 16, TypeScript, and Tailwind CSS
- Created main conversion interface with amount input and currency dropdowns
- Implemented API route to fetch live exchange rates from ExchangeRate-API
- Added real-time conversion with automatic updates on input changes
- Styled with responsive design and dark mode support
- Fixed stale data bug by resetting state when amount is invalid
- Implemented AbortController to prevent race conditions from in-flight requests

## Features
1. **Live Exchange Rates**: Fetches real-time currency conversion rates
2. **25+ Currencies**: Supports major world currencies including USD, EUR, GBP, JPY, and more
3. **Real-time Conversion**: Automatically converts as you type
4. **Responsive Design**: Works on desktop, tablet, and mobile devices
5. **Dark Mode**: Automatic dark mode support based on system preferences
6. **Error Handling**: User-friendly error messages for API failures
7. **Loading States**: Visual feedback during conversion

## Project Architecture

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Runtime**: Node.js 20

### File Structure
```
/
├── app/
│   ├── api/
│   │   └── exchange-rate/
│   │       └── route.ts          # API endpoint for fetching rates
│   ├── globals.css                # Global styles and Tailwind imports
│   ├── layout.tsx                 # Root layout component
│   └── page.tsx                   # Main currency converter page
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── postcss.config.mjs             # PostCSS configuration
└── next.config.ts                 # Next.js configuration
```

### Key Components
- **Main Page** (`app/page.tsx`): Client-side currency converter interface
- **API Route** (`app/api/exchange-rate/route.ts`): Server-side API to fetch exchange rates

### External API
- **Provider**: ExchangeRate-API (https://api.exchangerate-api.com)
- **Type**: Free, no API key required
- **Update Frequency**: Hourly (with Next.js caching)
- **Reliability**: Stable and accurate exchange rate data

## Development

### Running Locally
```bash
npm run dev
```
Server runs on port 5000 at http://0.0.0.0:5000

### Building for Production
```bash
npm run build
npm start
```

### Scripts
- `npm run dev`: Start development server on port 5000
- `npm run build`: Create production build
- `npm start`: Run production server
- `npm run lint`: Run ESLint

## Supported Currencies
USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, INR, MXN, BRL, ZAR, SGD, NZD, KRW, SEK, NOK, DKK, PLN, THB, HKD, RUB, TRY, AED, SAR

## User Preferences
None specified yet.

## Future Enhancements
- Historical exchange rate charts and trends
- Currency swap button for quick reversal
- Multiple simultaneous conversions
- Currency symbols and country flags
- Favorite currencies list
- Offline mode with cached rates
