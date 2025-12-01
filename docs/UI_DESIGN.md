⭐ GLOBAL UI VISION

The UI should feel like:

a terminal-inspired sci-fi control panel,

layered with holographic panels,

with occasional AI-driven glitches,

all inside a smooth modern idle-game layout.

Everything is crisp, minimal, dark, with neon accents.

Think:

➡️ SCP Terminal + Cyberpunk Lab + Cookie Clicker Clarity.

📐 MAIN LAYOUT
 ---------------------------------------------------------
|  TOP RESOURCE BAR                                      |
 ---------------------------------------------------------
| L-SIDEBAR NAV |              MAIN PANEL                 |
|               |                                          |
|               |------------------------------------------|
|               |   SUB-PANEL / INNER CONTENT AREA         |
|               |------------------------------------------|
 ---------------------------------------------------------
| BOTTOM EVENT FEED / AI MESSAGES (optional, toggleable) |
 ---------------------------------------------------------


Let’s break down each.

1️⃣ TOP RESOURCE BAR

This is the constantly visible, always-updated runway of the game.

Layout:

Full width at the top.

Fixed height.

No scrolling.

Auto-shrinks or tabs into categories late-game (when resources explode).

Style:

Dark background #0b0f12.

Neon accents on hover (cyan, magenta, toxic-green depending on resource type).

Slight scanline effect (subtle).

Contents (Left → Right):
Left: Core Resources

CP (Cognition Points)

PP (Processing Power)

TE (Training Efficiency)

AS (Automation Scripts)

Mid: Progression Resources

RO, MP

BP (Blueprints)

QM, SN

CYB

ST, CO

IE

BMM, PHC

DA

PM, CFo, MI

Right: Prestige Resources

RC (Residual Consciousness)

FD (Fractured Data)

CF (Core Fragments)

Behavior:

Hover → short tooltip explaining resource + humorous note

Click → opens dedicated sub-panel for that resource (advanced info)

2️⃣ LEFT SIDEBAR NAVIGATION

This is the main structure of the game.
Each tab appears when its gameplay phase is unlocked.

Style:

Vertical column

Icons + labels

Icons follow a consistent style (line-tech / neon)

Tabs softly glow when new content appears

Early Game Tabs:

Brain (your upgrades)

AI Core (AI upgrades)

Compute Lab (early machines)

Mid Game Tabs:

Robotics

Industry

Advanced Tech

Duality

Late Game Tabs:

Supermachines

Subterranean Dominion

Reality

Meta Tabs:

Protocol Reset (prestige)

Deep Protocol

The Descent

Lore Tabs:

Logs / SCP Files

Anomalies

AI Chat Console (integrated event feed)

Behavior:

Tabs gently vibrate when a new building/upgrade is available

Tabs can have notification badges (small neon dots)

3️⃣ MAIN PANEL (Center)

This is where the current tab’s main content appears.

The main panel is designed for clarity:

Consistent layout across tabs

Scalable for future content

Smooth transitions (Framer Motion recommended)

Each tab follows a pattern:

TITLE
Short Description / AI Comment

--- SECTION A ---
Buildings or Upgrades or Generators
(grid or list)

--- SECTION B ---
Multipliers / Stats / Modifiers
(optional, collapsible)

--- SECTION C ---
Flavor or Logs or Requirements
(optional)


Let’s detail the layout for each type of content.

4️⃣ SUB-PANEL STRUCTURE (Generically)
A) BUILDINGS PANEL

Used in Compute Lab, Robotics, Industry, Advanced Tech, Supermachines.

Grid layout:

1–3 columns depending on screen width

Each building is a “card”

Building Card Contents:

Icon (small, neon-glow outline)

Name

Description (1 humorous line)

Current amount

Production per second

Buy buttons:

Buy 1

Buy 10

Buy Max

Cost (multiple resources, each with icon)

Card Visuals:

Dark card

Soft border neon color depending on category:

Compute → blue

Robotics → yellow

Industry → cyan

Duality → purple

Reality → glitchy white/pink

B) UPGRADE PANEL

Used in Brain, AI Core, Duality, Reality.

List layout with collapsible categories:

Example:

▾ Neural Enhancements (Tier 2)
  - Neural Stabilizer  [Buy Button]  Cost: SN, QM
  - Reflex Amplifier   [Buy Button]
  - Pain Filter        [Buy Button]

▸ Cybernetic Body (Tier 3)

Properties:

Hovering an upgrade expands a small tooltip

Locked upgrades show requirements as redacted text until unlocked

Example of locked tooltip:

Requires: Synthetic Neurons
[REDACTED UNTIL FURTHER EVOLUTION]

C) STATS PANEL

Shown in advanced tabs (Duality, Supermachines, Reality).

Displays:

Global multipliers

Tick speed

Core synergy effects

Active buffs

AI mood

Anomaly index

Mostly informational.

5️⃣ BOTTOM BAR — AI EVENT FEED

This is where the humor, chaos, and narrative breathe.

Layout:

Horizontal strip along the bottom

Scrollable or fade-out system

AI messages appear in real-time

Variant modes:

General (info)

Sarcastic (AI mocking you)

Glitched (random characters flicker)

Redacted (SCP-style logs)

Examples:

“I have improved your reflexes by 0.2%. Please stop screaming.”
“One DrillBot hit a wall but said it was ‘emotionally necessary.’”
“Zero-Point Engine has produced 3 IE. Also your coffee is missing.”

This creates character, immersion, and identity.

6️⃣ VISUAL THEME & AESTHETICS
Color Palette

Background: Deep black-blue (#0a0d10)

Neon accents:

Cyan (#3edbf0) → Compute

Yellow (#ffe066) → Robotics

Magenta (#ff69f9) → Duality

Green (#21ff8b) → Biology

Purple (#bb55ff) → Reality

White glitch (#f0f0f0) → Transcendence

Fonts

Sans-serif, sharp (Inter, JetBrains Mono for numbers)

Optional terminal-style variant

Animations

Smooth fades

Subtle pulsing glows

Occasional screen distortion when anomalies happen

Panels slide in/out with ease

Particles

Very light:

floating binary strings

drifting neon dust

7️⃣ RESPONSIVE LOGIC
Desktop:

Full layout

Multi-column grids

Sidebar always visible

Mobile:

Sidebar collapses into icon-only row

Building cards stack vertically

Bottom event feed becomes a small chat bubble

Tablet:

Hybrid mode

Two columns instead of three

8️⃣ SPECIAL INTERACTIONS & CHAOTIC UI EFFECTS
AI Hijack Events

Occasionally, the AI hijacks the UI:

Swaps button labels

Adds sarcastic tooltips

Draws on the screen (ASCII ducks wearing lab coats)

“Auto-clicks” FOR you

Pretends to delete a resource (it’s a visual joke)

Reality Glitches

Starting Phase 11:

Panels flicker

Text morphs

Numbers show impossible values (intentionally)

Tabs temporarily change names

Random fonts switch for 1 second

Merge State (Phase 12)

UI becomes:

translucent

layered

slightly distorted

dual-color scheme

icons “echo” into multiple copies

9️⃣ WIREFRAME EXAMPLE (TEXT VERSION)
 ----------------------------------------------------------
| CP: 1.23K   PP: 4.29K   BP: 22      QM: 0.4    IE: 0     |
 ----------------------------------------------------------
| Brain | AI Core | Robotics | Industry | Tech | Duality | Reality | Prestige |
|---------------------------------------------------------|
|           [Advanced Tech]                                |
|   ----------------------------------------------------   |
|  | Quantum Reactor (x12)                             |  |
|  |  Produces: +0.5 QM/sec                            |  |
|  |  Cost: 1000 PP, 10 BP                              |  |
|  |  [BUY 1] [BUY 10] [BUY MAX]                       |  |
|   ----------------------------------------------------   |
|   ----------------------------------------------------   |
|  | Synthetic Neuron Printer (x6)                      |  |
|  |  Produces: +2 SN/sec                              |  |
|  |  Cost: 500 QM, 10 PP                               |  |
|  |  [BUY 1] [BUY 10] [BUY MAX]                       |  |
|   ----------------------------------------------------   |
 ----------------------------------------------------------
| AI: “I rewrote your dream last night. You're welcome.”  |
 ----------------------------------------------------------
