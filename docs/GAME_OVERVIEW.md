# Loom of Reality - Game Overview

## Introduction
**Loom of Reality** is an incremental idle game where the player acts as an Archivist-God weaving the fabric of existence. The game is built as a web application using React, TypeScript, and Zustand.

## Core Mechanics

### 1. Resources
The game currently features three primary resources:
- **Time**: The fundamental currency. Generated passively and by "Time Anchors".
- **Threads**: Spun from Time. Used to weave Stories.
- **Stories**: Complex narratives woven from Threads.

### 2. Production Chain
The economy follows a conversion pipeline:
1.  **Time Generation**:
    -   *Base Passive*: +0.1 Time/s
    -   *Manual*: "Anchor Time" button (+1 Time)
    -   *Producer*: **Time Anchor** (Costs Time, Produces Time)
2.  **Thread Spinning**:
    -   *Producer*: **Thread Spinner** (Costs Time, Produces Threads)
3.  **Story Weaving**:
    -   *Producer*: **Story Loom** (Costs Threads, Produces Stories)

### 3. Game Loop
-   **Tick Rate**: The game updates approximately 60 times per second (via `requestAnimationFrame`).
-   **State Management**: `Zustand` store holds the single source of truth (`resources`, `producers`).
-   **Persistence**: Game state is automatically saved to `localStorage` and restored on reload.

## Architecture

### Tech Stack
-   **Framework**: React 19 + Vite
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v3 (Cosmic Theme)
-   **State**: Zustand + Middleware (Persist)
-   **Icons**: Lucide React + Dynamic Asset Loader

### Key Components
-   **`src/store/gameStore.ts`**: The brain of the game. Handles logic, ticking, and purchasing.
-   **`src/config/*.ts`**: Data definitions. Adding new content happens here.
-   **`src/components/layout/GameLayout.tsx`**: Handles the immersive background, gradients, and noise overlay.
-   **`src/utils/assetLoader.ts`**: Dynamically loads images from `src/assets/` based on IDs.

## Visual Style
The game uses a "Cosmic/Void" aesthetic:
-   **Colors**: Deep violets, voids (black/dark blue), and glowing nebula accents (cyan, magenta, gold).
-   **Typography**: *Cinzel* (Serif) for headings, *JetBrains Mono* for numbers.
-   **Effects**: Glassmorphism, radial gradients, and subtle animations.
