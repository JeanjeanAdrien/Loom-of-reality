# How to Extend "Loom of Reality"

This guide is designed for LLM agents and developers to understand how to add new content to the game.

## Architecture Recap
- **State**: Managed by Zustand in `src/store/gameStore.ts`.
- **Config**: All game data is in `src/config/`.
- **Logic**: Core types are in `src/core/types.ts`.

## 1. How to Add a New Resource
1.  Open `src/config/resources.ts`.
2.  Add a new entry to the `RESOURCES` object.
    ```typescript
    newResource: {
      id: 'newResource',
      name: 'New Resource',
      description: 'Description here.',
      initialAmount: 0,
    },
    ```
3.  (Optional) If you need special logic for this resource (e.g., a cap), update `src/store/gameStore.ts`.

## 2. How to Add a New Producer
1.  Open `src/config/producers.ts`.
2.  Add a new entry to the `PRODUCERS` object.
    ```typescript
    newProducer: {
      id: 'newProducer',
      name: 'New Producer',
      description: 'Produces X.',
      cost: { time: 100 }, // Cost in resources
      production: { threads: 1 }, // Output per second
      costScaling: 1.15,
    },
    ```
3.  The UI (`ProducerPanel`) will automatically render it if it's in the config.

## 3. How to Add a New Upgrade
1.  Define the `Upgrade` interface in `src/core/types.ts` if not fully utilized yet.
2.  Create `src/config/upgrades.ts` (if not exists) following the pattern.
3.  Add logic in `src/store/gameStore.ts` to handle `buyUpgrade` effects.
    - Currently, `buyUpgrade` just adds the ID to the state. You need to implement the *effect* application (e.g., modifying multipliers in `tick`).

## 4. How to Add a New Mechanic (e.g., Prestige)
1.  **State**: Add new fields to `GameState` in `src/core/types.ts` (e.g., `prestigeCurrency`).
2.  **Actions**: Add a `prestige` action to `src/store/gameStore.ts`.
    ```typescript
    prestige: () => {
      // 1. Calculate reward
      // 2. Reset resources and producers
      // 3. Keep meta-upgrades
    }
    ```
3.  **UI**: Create a new panel component (e.g., `src/components/panels/PrestigePanel.tsx`) and add it to `src/App.tsx`.

## Naming Conventions
- **IDs**: camelCase (e.g., `timeAnchor`, `storyLoom`).
- **Files**: camelCase for logic (`gameLoop.ts`), PascalCase for Components (`ProducerPanel.tsx`).
- **Store Actions**: verbNoun (e.g., `buyProducer`, `addResource`).
