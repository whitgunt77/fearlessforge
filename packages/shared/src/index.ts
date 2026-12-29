export type Side = 'BLUE' | 'RED';
export type SeriesFormat = 'BO3' | 'BO5';
export type Role = 'TOP' | 'JUNGLE' | 'MID' | 'ADC' | 'SUPPORT';
export type ChampionTag =
  | 'ENGAGE'
  | 'SCALING'
  | 'SPLIT_PUSH'
  | 'POKE'
  | 'PICK'
  | 'TEAMFIGHT'
  | 'PEEL';

export interface Champion {
  id: string;
  name: string;
  roles: Role[];
  tags: ChampionTag[];
  comfortTier?: 'S' | 'A' | 'B';
  iconUrl?: string;
}

export interface DraftSlot {
  side: Side;
  role?: Role;
  championId: string | null;
}

export interface GameDraft {
  gameNumber: number; // 1–5
  blueTeamId: string;
  redTeamId: string;
  blueBans: (string | null)[]; // length 5
  redBans: (string | null)[];  // length 5
  bluePicks: DraftSlot[];      // length 5
  redPicks: DraftSlot[];       // length 5
  winner?: Side;
  completed: boolean;
}

export interface FearlessSeriesState {
  id: string;
  title: string;               // e.g., "Cloud9 vs. Team Liquid — Scrim Block"
  format: SeriesFormat;
  currentGameIndex: number;    // 0-based index into games[]
  blueTeam: TeamProfile;
  redTeam: TeamProfile;
  games: GameDraft[];
  /** Globally locked champion IDs picked in earlier completed games */
  fearlessLockedIds: string[];
  /** Optional branch label when coaches explore "what-if" scenarios */
  scenarioLabel?: string;
}

export interface MacroFingerprint {
  teamId: string;
  voidgrubPriorityPct: number;   // 0–100
  dragonPriorityPct: number;     // 0–100
  heraldConversionPct: number;   // 0–100
  blueSideWinRatePct: number;    // 0–100
  redSideWinRatePct: number;     // 0–100
  goldLeadAt20ConversionPct: number; // 0–100
  avgGameDurationMin: number;
  primaryIdentity: ChampionTag;
}

export interface TeamProfile {
  id: string;
  name: string;
  shortCode: string;           // e.g., "C9"
  accentHex: string;
  comfortChampions: Record<Role, string[]>; // ordered by priority
  macro: MacroFingerprint;
}

export type AlertSeverity = 'INFO' | 'WARNING' | 'CRITICAL';

export interface PivotAlert {
  id: string;
  teamId: string;
  severity: AlertSeverity;
  headline: string;            // e.g., "Enemy mid lost top 2 roam picks"
  detail: string;              // e.g., "Expect shift to scaling control mages."
  triggeredByChampionId: string;
  affectedRole?: Role;
}

export interface ScrimPrepBrief {
  generatedAtIso: string;
  nextGameNumber: number;
  targetTeamName: string;
  topBans: {
    championId: string;
    championName: string;
    reason: string;
  }[];
  dangerFlexPicks: string[];
  expectedWinCondition: string;
  keyObjectiveCall: string;
}
