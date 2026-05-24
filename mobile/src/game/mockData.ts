/**
 * Turf Wars - Mock On-Chain State + Simple Simulator
 * 
 * This is the heart of the early prototype. 
 * The 3D map and UI are pure readers + mutators of this state.
 * Later this will be replaced by:
 *   - PDA deserializers (L1 for staking / $TURF credits)
 *   - MagicBlock ER session state reads (counties, troops, decrees)
 *   - Real-time via WS or polling the router RPC
 */

import { HouseId, House, County, ActiveDecree, GameState, PlayerState } from './types';

// Devnet test wallet (the one we funded)
const DEVNET_WALLET = '3ijNLYRnhn897mtDmZDreQYo5V5BHGfoziC2VFePVAj5';

const HOUSES: Record<HouseId, House> = {
  aethel: {
    id: 'aethel',
    name: 'House Aethel',
    color: '#A8D5FF',
    secondaryColor: '#2E5C8A',
    capitalCountyId: 'county-2-1',
    description: 'Discipline & Defense',
  },
  cinder: {
    id: 'cinder',
    name: 'House Cinder',
    color: '#FF8A5B',
    secondaryColor: '#8B2500',
    capitalCountyId: 'county-5-0',
    description: 'Aggression & Expansion',
  },
  vesper: {
    id: 'vesper',
    name: 'House Vesper',
    color: '#7DD3C0',
    secondaryColor: '#2A4A4A',
    capitalCountyId: 'county--3-2',
    description: 'Strategy & Shadows',
  },
  aurelian: {
    id: 'aurelian',
    name: 'House Aurelian',
    color: '#F4D35E',
    secondaryColor: '#8B6F00',
    capitalCountyId: 'county-0--4',
    description: 'Wealth & Diplomacy',
  },
};

// 37-county prototype hex grid (radius ~3). Full 43 will be added with real adjacencies.
const COUNTY_NAME_POOL = [
  'Genesis Core', 'DeFi Delta', 'L1 Highlands', 'Meme Marshes', 'Validator Peaks',
  'NFT Archipelago', 'DAO Plains', 'Rekt Wastes', 'Phantom Fjords', 'Seeker Straits',
  'Anchor Atoll', 'Squad Sanctum', 'Solana Summit', 'Token Tundra', 'Yield Yonder',
  'Rug Ridge', 'Airdrop Abyss', 'FOMO Forest', 'HODL Harbor', 'Stake Stones',
  'Liquidity Lagoon', 'Bridge Bastion', 'Oracle Oasis', 'Fork Frontier', 'Moon Mesa',
  'Governance Grove', 'Vault Valley', 'Node Nexus', 'Shard Shore', 'Epoch Edge',
  'Consensus Canyon', 'Pulse Plateau', 'Crypto Crag', 'Block Bay', 'Dapp Dunes',
  'Hash Hills', 'Chain Cliffs',
];

function generateHexCounties(count: number = 37): County[] {
  const counties: County[] = [];
  const radius = 3;
  let idx = 0;

  for (let q = -radius; q <= radius; q++) {
    const rMin = Math.max(-radius, -q - radius);
    const rMax = Math.min(radius, -q + radius);
    for (let r = rMin; r <= rMax; r++) {
      if (idx >= count) break;

      const id = `county-${q}-${r}`;
      const isGenesis = q === 0 && r === 0;
      const name = COUNTY_NAME_POOL[idx % COUNTY_NAME_POOL.length] + (idx > 36 ? ` ${Math.floor(idx/37)+1}` : '');

      // Initial ownership clusters (very rough quadrants for prototype)
      let owner: HouseId | null = null;
      if (isGenesis) owner = null;
      else if (q >= 1 && r <= 1) owner = 'cinder';      // SE cluster
      else if (q <= -1 && r >= 0) owner = 'vesper';     // NW
      else if (q >= 0 && r <= -1) owner = 'aurelian';   // NE-ish
      else if (q <= 0 && r >= 1) owner = 'aethel';      // SW
      else owner = Math.random() > 0.6 ? 'aethel' : null;

      const baseLoyal = isGenesis ? 1200 : 180 + Math.floor(Math.random() * 420);
      const mercBonus = owner ? Math.floor(Math.random() * 90) : 0;

      counties.push({
        id,
        name: isGenesis ? 'Genesis Core' : name,
        q,
        r,
        owner,
        troops: {
          loyalists: baseLoyal + (owner === 'cinder' ? 80 : 0),
          mercenaries: mercBonus + (isGenesis ? 300 : 0),
        },
        isCapital: Object.values(HOUSES).some(h => h.capitalCountyId === id),
        isGenesis,
        lastUpdatedTick: 0,
      });
      idx++;
    }
    if (idx >= count) break;
  }
  return counties;
}

const INITIAL_COUNTIES = generateHexCounties(37);

// Make sure Capitals have owners and extra troops
const CAPITAL_FIX: Record<string, HouseId> = {
  'county-2-1': 'aethel',
  'county-5-0': 'cinder',
  'county--3-2': 'vesper',
  'county-0--4': 'aurelian',
};

INITIAL_COUNTIES.forEach(c => {
  if (CAPITAL_FIX[c.id]) {
    c.owner = CAPITAL_FIX[c.id];
    c.troops.loyalists += 650;
    c.isCapital = true;
  }
  if (c.isGenesis) {
    c.owner = null;
    c.troops.loyalists = 1450;
    c.troops.mercenaries = 420;
  }
});

const INITIAL_ACTIVE_DECREE: ActiveDecree | null = {
  houseId: 'cinder',
  type: 'offensive',
  targetCountyId: 'county-1-0',
  targetName: 'DeFi Delta',
  startedAt: Date.now() - 1000 * 3600 * 19, // 19h ago
  endsAt: Date.now() + 1000 * 3600 * 29,    // ~29h remaining (mock 48h window)
  votesFor: 12480,
};

const INITIAL_PLAYER: PlayerState = {
  wallet: DEVNET_WALLET,
  houseId: 'cinder', // demo: player is in House Cinder
  undeployedLoyalists: 1840,
  undeployedMercs: 620,
  turfBalance: 4780,
  tskrStake: 12500,
};

export const INITIAL_GAME_STATE: GameState = {
  tick: 47,
  currentTime: Date.now(),
  nextCheckpointAt: Date.now() + 1000 * 60 * 38, // ~38 min to next 6h tick (demo)
  counties: INITIAL_COUNTIES,
  houses: HOUSES,
  activeDecree: INITIAL_ACTIVE_DECREE,
  player: INITIAL_PLAYER,
  totalTurfMinted: 1849200,
};

// Very simple checkpoint simulator (illustrates core rules for prototype testing)
export function simulateCheckpoint(state: GameState): GameState {
  const newState = structuredClone(state);
  newState.tick += 1;
  newState.currentTime = Date.now();
  newState.nextCheckpointAt = Date.now() + 1000 * 60 * 60 * 6; // next in 6h

  const decree = newState.activeDecree;

  newState.counties = newState.counties.map(county => {
    let { loyalists, mercenaries } = county.troops;

    // Decay on non-conflict adjacent counties (simplified: 8-12% on non-active)
    const isConflict = decree && (county.id === decree.targetCountyId || 
      Math.abs(county.q - (newState.counties.find(c=>c.id===decree.targetCountyId)?.q || 0)) <= 1);

    if (!county.isCapital && !county.isGenesis && !isConflict) {
      const decay = 0.09 + Math.random() * 0.04;
      loyalists = Math.floor(loyalists * (1 - decay));
      mercenaries = Math.floor(mercenaries * (1 - decay));
    }

    // Passive loyalist drip from Genesis + owned barracks (very rough)
    if (county.owner) {
      const drip = county.isGenesis ? 28 : 6;
      loyalists += drip;
    }

    // If active decree and this is the target, do a tiny "battle" demo
    if (decree && county.id === decree.targetCountyId && county.owner !== decree.houseId) {
      // Attacker gets small bonus this tick
      const attackerBonus = Math.floor((loyalists + mercenaries) * 0.04);
      // For demo: slowly shift some troops toward attacker house ownership (very simplified)
      if (Math.random() < 0.35) {
        // "flip" a few mercs conceptually
        mercenaries = Math.max(0, mercenaries - 12);
      }
    }

    return {
      ...county,
      troops: { loyalists: Math.max(0, loyalists), mercenaries: Math.max(0, mercenaries) },
      lastUpdatedTick: newState.tick,
    };
  });

  // Demo: occasionally auto-generate a new decree or clear old one
  if (decree && Date.now() > decree.endsAt) {
    newState.activeDecree = null;
  }

  // Player drip (yield simulation)
  newState.player.turfBalance += 11;
  newState.player.undeployedLoyalists += 3;

  newState.totalTurfMinted += 420;

  return newState;
}

// Helper: get county by id
export function getCounty(state: GameState, id: string): County | undefined {
  return state.counties.find(c => c.id === id);
}

// Quick troop totals for a county
export function getTotalTroops(county: County): number {
  return county.troops.loyalists + county.troops.mercenaries;
}
