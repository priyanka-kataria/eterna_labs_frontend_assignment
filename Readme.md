# Axiom Clone - Eterna Labs Frontend Assigment

A modern, real-time token trading table application built with React, TypeScript, and Redux. This project provides a responsive interface for viewing and tracking token prices with real-time WebSocket updates.

## Features

- **Real-time Data Updates**: Live token price updates via WebSocket
- **Responsive Design**: Mobile-friendly interface with adaptive layouts
- **State Management**: Redux for centralized state management
- **Component Architecture**: Atomic design pattern (atoms, molecules, parts)
- **Error Handling**: Error boundary component for graceful error management
- **Type Safety**: Full TypeScript support
- **Mock Data Support**: Simulated WebSocket and token data for testing
- **Performance Optimized**: Auto-hiding scrollbars and optimized re-renders

### vercel Deployed URL
https://eterna-labs-frontend-assignment-eight.vercel.app/

## ScreenShot
<img width="1898" height="962" alt="image" src="https://github.com/user-attachments/assets/28e14ef2-e633-4859-9005-6ee8b7f41142" />
<img width="1233" height="917" alt="image" src="https://github.com/user-attachments/assets/a436bc0b-927e-44c3-8294-0732e1f458b7" />



## Project Structure

```
src/
├── app/                          # Next.js app configuration
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Home page
│
├── components/
│   ├── atoms/                   # Small reusable UI elements
│   │   ├── Avatar.tsx
│   │   ├── Badge.tsx
│   │   ├── IconButton.tsx
│   │   ├── Modal.tsx
│   │   ├── Popover.tsx
│   │   ├── PriceText.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Skeleton.tsx
│   │   └── Tooltip.tsx
│   │
│   ├── molecules/               # Composed components from atoms
│   │   ├── ColumnHeader.tsx
│   │   ├── TokenCard.tsx
│   │   ├── TokenCardSkeleton.tsx
│   │   ├── TokenDetailsPopover.tsx
│   │   └── index.ts
│   │
│   ├── parts/                   # Page sections and layouts
│   │   ├── ErrorBoundary.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Model.tsx
│   │   ├── PulseTable.tsx
│   │   ├── TokenColumn.tsx
│   │   ├── Toolbar.tsx
│   │   └── index.ts
│   │
│   └── providers/               # App-level context providers
│       ├── QueryProvider.tsx
│       ├── ReduxProvider.tsx
│       └── index.tsx
│
├── hooks/                       # Custom React hooks
│   ├── useAutoHideScrollbar.ts  # Auto-hide scrollbar behavior
│   ├── useMediaQuery.ts         # Responsive media queries
│   ├── useNewTokenSimulator.ts  # Simulate new token arrivals
│   ├── useTokens.ts            # Token data management
│   ├── useWebSocket.ts         # WebSocket connection management
│   └── index.ts
│
├── services/                    # External services
│   ├── api.ts                  # API calls
│   ├── mockWebSocket.ts        # Mock WebSocket service
│   └── newTokenSimulator.ts    # Token simulation service
│
├── store/                       # Redux store
│   ├── index.ts                # Store configuration
│   └── slices/
│       ├── priceSlice.ts       # Price state management
│       └── uiSlice.ts          # UI state management
│
├── types/                       # TypeScript type definitions
│   └── index.ts
│
└── utilities/                   # Helper functions
    ├── constants.ts            # Application constants
    ├── formatters.ts           # Data formatting utilities
    ├── mockData.ts             # Mock data generators
    └── utils.ts                # General utilities
```

## Tech Stack

- **Framework**: Next.js with React 18
- **Language**: TypeScript
- **State Management**: Redux
- **Real-time**: WebSocket API
- **Styling**: CSS Modules / Tailwind CSS
- **Component Pattern**: Atomic Design

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# or with yarn
yarn install
```

## Development

### Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Key Components

### Atoms
Smallest reusable UI components:
- **Tooltip**: Information tooltips for UI elements
- **Badge**: Status and category badges
- **Avatar**: User/token avatars
- **Modal**: Dialog modals for user interactions
- **Popover**: Floating information panels

### Molecules
Composed components combining atoms:
- **TokenCard**: Individual token display card
- **ColumnHeader**: Table column headers with sorting
- **TokenDetailsPopover**: Detailed token information

### Parts
Larger page sections:
- **PulseTable**: Main token trading table
- **Header**: Application header
- **Footer**: Application footer
- **Toolbar**: Action buttons and filters
- **ErrorBoundary**: Error handling wrapper

## Hooks

- `useTokens()`: Fetch and manage token data
- `useWebSocket()`: Handle WebSocket connections
- `useMediaQuery()`: Responsive design queries
- `useAutoHideScrollbar()`: Auto-hide scrollbar behavior
- `useNewTokenSimulator()`: Simulate incoming tokens

## Services

- **mockWebSocket**: Simulated WebSocket for development/testing
- **newTokenSimulator**: Generate mock token data
- **api**: Backend API integration

## Redux Store

### Price Slice
Manages token price data and updates

### UI Slice
Manages UI state (modals, popovers, loading states)

## Utilities

- **formatters**: Number, price, and date formatting
- **constants**: Application-wide constants
- **mockData**: Mock data generators
- **utils**: General helper functions

## Contributing

1. Follow the atomic design pattern for new components
2. Keep components focused and single-responsibility
3. Use TypeScript for type safety
4. Add unit tests for new features
