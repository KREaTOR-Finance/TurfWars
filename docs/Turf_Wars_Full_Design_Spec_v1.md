# Turf Wars — Full Design Specification v1.0

**A fully decentralized, autonomous grand strategy game on Solana + MagicBlock Ephemeral Rollups.**

*Every decision has weight. Every 6 hours the map can change. The only server is the blockchain.*

---

## 1. Executive Summary & Vision

Turf Wars is a persistent, on-chain war game where players stake the Solana Mobile token (SKR) to earn an exclusive in-game resource ($TURF) that they spend on troops, political influence, and military surges. The game runs entirely on Solana L1 (for staking/yield) and MagicBlock Ephemeral Rollups (for gasless, real-time gameplay and automated 6-hour checkpoints).

There is **no central server**, no admin who can change outcomes, and no off-chain database of truth. All state lives in PDAs. All rules are enforced by immutable (or governed) on-chain programs.

### Core Innovations
- **48-hour public decree system** with a hard "one decree at a time" limit per House, forcing real strategic choice (attack vs. defend/rebuttal).
- **Capital siege mechanics**: You must fully encircle a rival's Capital before you can attack it. Capturing it eliminates the entire House.
- **1,000-deployer cap per county + overflow reinforcement**: Massive battles are possible, but concentrated. Late arrivals still contribute via adjacent staging.
- **Troop recall at any time** (even after retreat) for a $TURF cost — mobility with economic friction.
- **Fully autonomous execution** via MagicBlock Managed Cranks and Magic Actions. The game runs itself 24/7.
- **Rich 3D mobile-first UX** with session keys for true gasless play on Seeker devices.

The result is a game that feels like a living board game + grand strategy MMO, but with cryptographic guarantees and no company that can shut it down.

---

## 2. Core Gameplay Loop & Why Players Check Their Phones

### Peacetime (Most of the Time)
- Players stake SKR → earn passive $TURF and Loyalist soldiers.
- Freely move troops between any counties they own.
- Vote on buildings and minor proposals.
- Build economic and military power.

### The 48-Hour Hot War (When a Decree Fires)
When any House passes an Offensive or Defensive Decree:
1. The target county (and its adjacent counties) become a **Conflict Zone**.
2. All members of the declaring House are **locked** to deploying only in the conflict county + adjacent owned counties.
3. Decay begins on adjacent counties (10% per 6-hour checkpoint).
4. Everyone knows exactly when the battle will resolve (the scheduled checkpoint 48 hours later).
5. Players check constantly: troop counts, $TURF balance for one last surge, Parliament votes, Faction chat coordination.

At the resolution checkpoint the map actually changes. Ownership can flip. Troops retreat or die. The political situation on the continent shifts.

This rhythm — long periods of preparation punctuated by high-stakes, public, time-limited conflicts — is what makes the game addictive on mobile.

---

## 3. The World: Map, Houses, Factions, Capitals

### The Map
- 43 counties on a hex grid (the Cryptoverse).
- Themed after blockchain culture (DeFi Delta, L1 Highlands, Meme Marshes, NFT Archipelago, DAO Plains, Rekt Wastes, Validator Peaks).
- Every county has a unique benefit that ultimately helps generate, move, or preserve troops.
- Genesis (center) is uncapturable and gives a small global Loyalist trickle.

### Houses (4 Founding)
Fixed identities with color schemes and starting Capitals:

- **House Aethel** (White/Blue) — Discipline & Defense
- **House Cinder** (Orange) — Aggression & Expansion
- **House Vesper** (Teal/Purple) — Strategy & Shadows
- **House Aurelian** (Yellow/White) — Wealth & Diplomacy

Each House has one **Capital** (publicly known). The Capital:
- Never suffers decay.
- Grants +50% effective troops ("Last Stand") when attacked.
- Can only be attacked if the aggressor owns **every adjacent county** (full encirclement required).

### Factions (4 per House, max 250 players each)
- Player-created, named, and colored.
- Faction leaders can propose decrees for the whole House and set a "focus county."
- Membership requires leader approval.
- Creates social texture and smaller coordinated units inside the larger House.

When a House is eliminated (its Capital captured), all members become neutral and can apply to join any surviving Faction (even the conqueror's). They start with zero soldiers but keep their staked SKR and $TURF.

---

## 4. Economy & Tokenomics

### SKR → $TURF (The Only Way to Earn Power)
- Players stake SKR into the Turf Wars Vault (L1 program).
- The Vault delegates to the Solana Mobile Guardian stake pool (~18-24% APY).
- Yield split (automated every 48-hour epoch):
  - **8%** equivalent minted as $TURF credits (tracked cumulatively on L1 per staker).
  - **10%** sent to the game Treasury (SKR).
- $TURF is **non-transferable and non-cashable**. It only exists to be spent inside the game.

### Unstaking
- 4-day cooldown.
- Small fee on withdrawal (goes to Treasury).
- $TURF drip stops the moment the cooldown begins.

### Soldier Generation
- **Loyalists** (core army): Generated passively each 6-hour checkpoint from Genesis + Barracks buildings. Distributed proportionally to House members based on tSKR stake.
- **Mercenaries** (tactical burst): Bought instantly with $TURF (or external SOL/USDC that goes to Treasury). 5 $TURF = 1 Mercenary via Rally Recruitment.

---

## 5. Military System

### Deployment Rules (The Heart of Friction)
- **Peacetime**: Deploy to any county your House owns.
- **During Active Decree** (the 48-hour war window): You may **only** deploy to the decreed target county and any owned counties immediately adjacent to it.
- Troops can be **recalled** to your global undeployed pool at any time (0.01 $TURF per soldier cost), even after a retreat. This is the main way players reposition during war.

### 1,000 Deployer Cap + Overflow
Each county supports a maximum of 1,000 distinct wallet addresses with troops. When the cap is hit:
- New deployers are directed to adjacent friendly counties.
- An automatic "overflow reinforcement" mechanic at checkpoint pulls troops from those adjacent counties into the battle if any slots open (due to casualties or decay).

### Decay (Supply Line Pressure)
- 0% decay inside the active Conflict Zone itself.
- 10% per checkpoint on all troops in counties adjacent to any active Conflict Zone.
- 0% decay inside Capitals or counties with a Garrison building (safe rear areas).
- Post-battle 10% decay hits the former conflict county and its neighbors.

### Command Surge
Spend $TURF for a temporary personal multiplier (up to +50%) on your own troops in one county for one checkpoint. Classic "all-in" button for a decisive push.

---

## 6. Political System — The Decree Engine

This is the single most important design element.

**Rule**: Each House may have **exactly one active Decree** at any time (Offensive Target or Defensive Alert). It cannot have both.

- Proposal costs 50 $TURF (burned).
- Public $TURF-weighted vote (1 $TURF = 1 vote) until the next checkpoint.
- If passed → the Decree locks in and will execute exactly 48 hours later (8 checkpoints).
- No new Decree can be proposed until the current one resolves.

### Offensive Target (+10% attacker bonus)
- Declares "we are attacking this county at this future checkpoint."
- All House members are restricted to that front for the full 48 hours.

### Defensive Alert (+25% defender bonus)
- Declares "we are fortifying this county."
- The +25% applies only if the county is attacked.

### The Rebuttal Dilemma (The Core Tension)
When your Capital or key county is targeted:
- You can spend your single Decree slot on a **Defensive Alert** there (+25%, and you can still reinforce it).
- **OR** you can launch a **Counter-Offensive** elsewhere (+10% on your chosen target).
- You cannot do both. Choosing to counter-punch means the original attack proceeds with no decree bonus from you.

This single rule creates more interesting politics and feints than almost any other mechanic in the game.

---

## 7. Battle Resolution & Conquest

At the scheduled checkpoint:

1. **Overflow** pulls reserves from adjacent counties if the 1,000 cap has room.
2. **Tally** effective troops (personal surges + decree bonuses + Capital Last Stand +50% if applicable).
3. **Winner** takes the county.
4. **Retreat**: Loser moves 80% of survivors to the best adjacent friendly county (20% destroyed). If no friendly adjacent county exists → total destruction.
5. **Post-battle decay** (10%) on the contested county and neighbors.
6. Decree slot is freed for everyone involved.

### Capital Capture = House Elimination
- All defending troops in the Capital are transferred to the victor (they become the victor's soldiers).
- The losing House is dissolved.
- All its other counties become neutral.
- All its members become neutral wanderers who can apply to rejoin any surviving Faction (with leader approval). They start with 0 troops.

This is how the game eventually ends: one House captures the last rival Capital and becomes the sole survivor.

---

## 8. Buildings & Parliament

Houses unlock building slots by total SKR staked (Level 1 = 1 slot, Level 5 = 5 slots).

Buildings are placed via separate Parliament proposals (no 48-hour wait) and include:
- Barracks (more Loyalists)
- Garrison (decay immunity)
- Watchtower, Walls, Workshop, Spy Network, Command Center, etc.

Parliament is $TURF-weighted voting. $TURF spent on votes is burned.

---

## 9. On-Chain Architecture (The Technical Foundation)

### Two Programs
- **turf_wars_staking** (L1) — SKR Vault, tSKR mint, Guardian delegation, yield split, 4-day cooldowns, cumulative $TURF credits.
- **turf_wars_game** (deployed to MagicBlock Ephemeral Rollup) — All game state and logic (Counties, Houses, troops, decrees, resolve_checkpoint).

### MagicBlock Ephemeral Rollups
- 12-hour sessions (bi-daily).
- Managed Cranks automatically call `resolve_checkpoint` every 6 hours inside the ER (gasless, no external bots required).
- Magic Actions handle session commit + re-delegation.
- Session keys (12-hour scoped) give players gasless signing after one initial wallet approval.

### Key PDAs (Selected)
- `GameState`, `House`, `Faction`, `County` (contains the 1,000-entry deployers Vec), `UserProfile`, `Deployment`, `Proposal`, `BuildingInstance`.
- L1: `Vault`, `UserStakeRecord`, `Cooldown`.

Full schemas and `resolve_checkpoint` pseudocode are included in the appendices of the implementation docs.

---

## 10. Frontend & 3D Mobile UX Vision

**Tech Stack**
- React Native + Three.js (React Three Fiber) or Unity for the 3D layer.
- Solana Mobile Wallet Adapter + MagicBlock session keys.
- Real-time updates via WebSocket subscriptions to ER accounts.

**Experience**
- A beautiful, slightly curved 3D hex globe/map with House-specific architectural styles.
- Conflict zones literally glow and pulse.
- Troop movements are visible particle flows.
- Tapping a hex opens a rich 3D detail panel.
- Session key creation is a single biometric prompt at the start of each 12-hour window.
- Push notifications feel like actual war dispatches.

The game is deliberately designed so that "checking your phone" feels like checking a living strategic theater, not a chore.

---

## 11. Locked Parameters (v1.0)

| Category                  | Value                                      |
|---------------------------|--------------------------------------------|
| Checkpoint interval       | 6 hours (4 per day)                        |
| Decree preparation        | 48 hours (8 checkpoints)                   |
| Decrees per House         | 1 active at a time (Offensive **or** Defensive) |
| Deployer cap per county   | 1,000 (with overflow from adjacent)        |
| Factions per House        | 4                                          |
| Max players per Faction   | 250                                        |
| Decay (adjacent to conflict) | 10% per checkpoint                      |
| Retreat survival          | 80% (20% destroyed)                        |
| Offensive bonus           | +10% effective troops                      |
| Defensive Alert bonus     | +25% effective troops                      |
| Capital Last Stand        | +50% (requires full encirclement to attack) |
| Command Surge             | 1 $TURF = +2% (max +50% per player)       |
| Rally Recruitment         | 5 $TURF = 1 Mercenary                      |
| Decree proposal cost      | 50 $TURF (burned)                          |
| Recall cost               | 0.01 $TURF per soldier                     |
| Unstake cooldown          | 4 days                                     |

(House level thresholds, exact building bonuses, and full county ledger are defined in the appendices.)

---

## 12. Implementation Roadmap (High-Level)

1. **Scaffold** with `create-solana-game` + add custom PDAs/handlers.
2. **L1 Staking Program** (Vault, tSKR, Guardian CPI, yield split).
3. **ER Game Program** (all game logic + `resolve_checkpoint`).
4. **MagicBlock Integration** (sessions, cranks, credit sync).
5. **3D Mobile Frontend** (hex globe, real-time updates, session keys).
6. **Simulation & Balance** (bot wars on devnet).
7. **Testnet Launch** → public playtest → Mainnet.

---

**This document is the canonical reference for Turf Wars v1.0.**

All mechanics, numbers, and architectural decisions above are locked unless explicitly changed via the governance process after launch.

The Cryptoverse awaits its first war.

---

*End of v1.0 Specification*

(Appendices containing the full 43-county ledger, exact PDA Rust structs, complete `resolve_checkpoint` pseudocode, and House Capital assignments are available in the companion technical implementation document upon request.)