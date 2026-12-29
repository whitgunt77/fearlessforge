export type Side = 'BLUE' | 'RED';
export type SeriesFormat = 'BO3' | 'BO5';
export type Role = 'TOP' | 'JUNGLE' | 'MID' | 'ADC' | 'SUPPORT';
export type ChampionTag = 'ENGAGE' | 'SCALING' | 'SPLIT_PUSH' | 'POKE' | 'PICK' | 'TEAMFIGHT' | 'PEEL';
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
    gameNumber: number;
    blueTeamId: string;
    redTeamId: string;
    blueBans: (string | null)[];
    redBans: (string | null)[];
    bluePicks: DraftSlot[];
    redPicks: DraftSlot[];
    winner?: Side;
    completed: boolean;
}
export interface FearlessSeriesState {
    id: string;
    title: string;
    format: SeriesFormat;
    currentGameIndex: number;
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
    voidgrubPriorityPct: number;
    dragonPriorityPct: number;
    heraldConversionPct: number;
    blueSideWinRatePct: number;
    redSideWinRatePct: number;
    goldLeadAt20ConversionPct: number;
    avgGameDurationMin: number;
    primaryIdentity: ChampionTag;
}
export interface TeamProfile {
    id: string;
    name: string;
    shortCode: string;
    accentHex: string;
    comfortChampions: Record<Role, string[]>;
    macro: MacroFingerprint;
}
export type AlertSeverity = 'INFO' | 'WARNING' | 'CRITICAL';
export interface PivotAlert {
    id: string;
    teamId: string;
    severity: AlertSeverity;
    headline: string;
    detail: string;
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
