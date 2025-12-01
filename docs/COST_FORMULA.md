1.3 Per-Building Cost Examples

I’ll give each producer:

Base cost

Growth factor

Resources used
(You can tweak numbers but structure is good.)

PHASE 1

1) Janky Compute Node

Cost formula:

PP not used, cost paid in CP

cost_CP(n) = 10 × 1.12^n

Cheap, pushes player to click early.

2) Think Routine (Active)

Not a building, no scaling cost (just clicks).

PHASE 2

3) Script Runner

Cost: CP + PP

cost_CP(n) = 50 × 1.11^n

cost_PP(n) = 20 × 1.10^n

4) Training Loop Module

Cost: PP only

cost_PP(n) = 100 × 1.12^n

PHASE 3 – Robotics

5) Assembly Arm Mk1

Cost: PP

cost_PP(n) = 200 × 1.13^n

6) DrillBot

Cost: PP + MP

cost_PP(n) = 300 × 1.13^n

cost_MP(n) = 50 × 1.10^n

7) StackLoader Drone

Cost: PP

cost_PP(n) = 400 × 1.14^n

PHASE 4 – Industrialization

8) Hypernode Cluster

Cost: PP + BP

cost_PP(n) = 1500 × 1.14^n

cost_BP(n) = 10 × 1.12^n

9) Assembly Line

Cost: MP

cost_MP(n) = 200 × 1.13^n

10) Blueprint Generator

Cost: PP

cost_PP(n) = 2500 × 1.15^n

PHASE 5 – Advanced Tech

11) Quantum Reactor

Cost: PP + BP + EU

cost_PP(n) = 5000 × 1.16^n

cost_BP(n) = 50 × 1.13^n

cost_EU(n) = 100 × 1.12^n

12) Synthetic Neuron Printer

Cost: QM + PP

cost_QM(n) = 10 × 1.15^n

cost_PP(n) = 6000 × 1.14^n

PHASE 6 – Duality Seed

13) Neural Forge

Cost: SN + BP

cost_SN(n) = 50 × 1.16^n

cost_BP(n) = 100 × 1.14^n

14) Recursive Thought Loop

Cost: PP + QM

cost_PP(n) = 8000 × 1.15^n

cost_QM(n) = 5 × 1.14^n

PHASE 7 – Co-Ascension

15) Dream Sync Chamber

Cost: SN + QM

cost_SN(n) = 200 × 1.16^n

cost_QM(n) = 20 × 1.16^n

16) Co-Processing Spine

Cost: SN + CYB

cost_SN(n) = 500 × 1.17^n

cost_CYB(n) = 5 × 1.15^n

PHASE 8 – Supermachines

Here we start adding polynomial.

Let p = 0.002 initially.

17) Zero-Point Engine

Primary cost: IE, secondary: QM

cost_QM(n) = 100 × 1.18^n × (1 + 0.002·n²)

cost_IE(n) = 5 × 1.20^n

18) Recursive Nanoforge

Cost: QM + MP

cost_QM(n) = 150 × 1.18^n × (1 + 0.002·n²)

cost_MP(n) = 2000 × 1.16^n

19) Probability Stabilizer

Cost: IE + BP

cost_IE(n) = 10 × 1.20^n × (1 + 0.003·n²)

cost_BP(n) = 500 × 1.17^n

PHASE 9 – Cyborg Rebirth

20) Nanobot Refinery

Cost: BMM (you feed old BMM into better refineries) + QM

cost_BMM(n) = 5 × 1.18^n × (1 + 0.003·n²)

cost_QM(n) = 300 × 1.17^n

PHASE 10 – Subterranean Dominion

21) AI Nest Cluster

Cost: DA + PP

cost_DA(n) = 0.5 × 1.20^n × (1 + 0.004·n²)

cost_PP(n) = 25000 × 1.18^n

22) Mega-Processing Cube

Cost: IE + BP + MP

cost_IE(n) = 20 × 1.22^n × (1 + 0.004·n²)

cost_BP(n) = 1000 × 1.18^n

cost_MP(n) = 10000 × 1.17^n

PHASE 11 – Reality Bending

Let p = 0.005 here.

23) Paradox Field Generator

Cost: IE + QM + PM

cost_IE(n) = 50 × 1.22^n × (1 + 0.005·n²)

cost_QM(n) = 500 × 1.20^n

cost_PM(n) = 0.5 × 1.18^n

24) Chrono-Foam Lab

Cost: PM + IE

cost_PM(n) = 1 × 1.20^n × (1 + 0.005·n²)

cost_IE(n) = 75 × 1.22^n

PHASE 12 – Beyond Duality

Use growth = 1.24–1.25, p = 0.008.

25) Identity Splitter

Cost: PM + MI

cost_PM(n) = 2 × 1.23^n × (1 + 0.008·n²)

cost_MI(n) = 5 × 1.22^n

26) Ontology Forge

Cost: IE + OF (yes, it consumes itself for upgrades if you want 😈, or IE + PM for simpler)
Option simple:

cost_IE(n) = 100 × 1.25^n × (1 + 0.008·n²)

cost_PM(n) = 5 × 1.23^n