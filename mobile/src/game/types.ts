/**
 * Turf Wars - Core TypeScript types
 * Source of truth for both mock prototype and future on-chain PDA / MagicBlock state.
 * Matches the Turf Wars Full Design Spec v1.
 */

export type HouseId = 'aethel' | 'cinder' | 'vesper' | 'aurelian';

export interface House {
  id: HouseId;
  name: string;
  color: string; // primary hex color for UI + 3D
  secondaryColor?: string;
  capitalCountyId: string;
  description: string;
}

export type DecreeType = 'offensive' | 'defensive';

export interface ActiveDecree {
  houseId: HouseId;
  type: DecreeType;
  targetCountyId: string;
  targetName: string;
  startedAt: number; // ms timestamp
  endsAt: number;   // 48h later
  votesFor: number; // $TURF weighted mock
}

export interface County {
  id: string;
  name: string;
  q: number; // axial coordinate
  r: number;
  owner: HouseId | null;
  troops: {
    loyalists: number;   // from yield / barracks
    mercenaries: number; // bought with $TURF
  };
  isCapital: boolean;
  isGenesis: boolean;
  lastUpdatedTick: number;
  // future: buildings, bonus multipliers
}

export interface PlayerState {
  wallet: string; // devnet pubkey or MWA
  houseId: HouseId | null; // which House they belong to (or null if neutral)
  undeployedLoyalists: number;
  undeployedMercs: number;
  turfBalance: number; // spendable
  tskrStake: number;   // effective for yield
  // future: deployments map<countyId, amount>
}

export interface GameState {
  tick: number;                    // checkpoint counter
  currentTime: number;             // Date.now()
  nextCheckpointAt: number;        // ms
  counties: County[];
  houses: Record<HouseId, House>;
  activeDecree: ActiveDecree | null;
  player: PlayerState;
  // global stats
  totalTurfMinted: number;
}

export type CountyId = string;

// Pure helper (used by both mock simulator and 3D renderer)
export function getTotalTroops(county: { troops: { loyalists: number; mercenaries: number } }): number {
  return county.troops.loyalists + county.troops.mercenaries;
}
