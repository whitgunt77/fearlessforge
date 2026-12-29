import type {
  Champion,
  FearlessSeriesState,
  GameDraft,
  TeamProfile,
} from '@fearlessforge/shared';

export const CHAMPION_POOL: Champion[] = [
  // TOP
  { id: 'ksante', name: "K'Sante", roles: ['TOP'], tags: ['ENGAGE', 'TEAMFIGHT', 'PEEL'], comfortTier: 'S' },
  { id: 'rumble', name: 'Rumble', roles: ['TOP'], tags: ['TEAMFIGHT', 'POKE'], comfortTier: 'S' },
  { id: 'renekton', name: 'Renekton', roles: ['TOP', 'MID'], tags: ['ENGAGE', 'PICK'], comfortTier: 'A' },
  { id: 'jax', name: 'Jax', roles: ['TOP'], tags: ['SPLIT_PUSH', 'SCALING'], comfortTier: 'S' },
  { id: 'gnar', name: 'Gnar', roles: ['TOP'], tags: ['ENGAGE', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'ambessa', name: 'Ambessa', roles: ['TOP', 'MID'], tags: ['SPLIT_PUSH', 'PICK'], comfortTier: 'S' },
  { id: 'ornn', name: 'Ornn', roles: ['TOP'], tags: ['ENGAGE', 'SCALING', 'TEAMFIGHT'], comfortTier: 'A' },

  // JUNGLE
  { id: 'vi', name: 'Vi', roles: ['JUNGLE'], tags: ['PICK', 'ENGAGE'], comfortTier: 'S' },
  { id: 'skarner', name: 'Skarner', roles: ['JUNGLE', 'TOP'], tags: ['ENGAGE', 'PICK', 'TEAMFIGHT'], comfortTier: 'S' },
  { id: 'sejuani', name: 'Sejuani', roles: ['JUNGLE'], tags: ['ENGAGE', 'PEEL'], comfortTier: 'A' },
  { id: 'maokai', name: 'Maokai', roles: ['JUNGLE', 'SUPPORT'], tags: ['ENGAGE', 'POKE', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'viego', name: 'Viego', roles: ['JUNGLE'], tags: ['PICK', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'nocturne', name: 'Nocturne', roles: ['JUNGLE'], tags: ['PICK', 'ENGAGE'], comfortTier: 'A' },
  { id: 'zyra', name: 'Zyra', roles: ['JUNGLE', 'SUPPORT'], tags: ['POKE', 'TEAMFIGHT'], comfortTier: 'B' },

  // MID
  { id: 'azir', name: 'Azir', roles: ['MID'], tags: ['SCALING', 'TEAMFIGHT', 'PEEL'], comfortTier: 'S' },
  { id: 'orianna', name: 'Orianna', roles: ['MID'], tags: ['SCALING', 'TEAMFIGHT'], comfortTier: 'S' },
  { id: 'ahri', name: 'Ahri', roles: ['MID'], tags: ['PICK', 'ENGAGE'], comfortTier: 'S' },
  { id: 'yone', name: 'Yone', roles: ['MID', 'TOP'], tags: ['ENGAGE', 'SPLIT_PUSH', 'SCALING'], comfortTier: 'S' },
  { id: 'sylas', name: 'Sylas', roles: ['MID', 'TOP'], tags: ['PICK', 'ENGAGE'], comfortTier: 'A' },
  { id: 'syndra', name: 'Syndra', roles: ['MID'], tags: ['POKE', 'PICK'], comfortTier: 'A' },
  { id: 'taliyah', name: 'Taliyah', roles: ['MID', 'JUNGLE'], tags: ['POKE', 'PICK', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'corki', name: 'Corki', roles: ['MID', 'ADC'], tags: ['POKE', 'SCALING'], comfortTier: 'A' },

  // ADC
  { id: 'kaisa', name: "Kai'Sa", roles: ['ADC'], tags: ['PICK', 'SCALING'], comfortTier: 'S' },
  { id: 'xayah', name: 'Xayah', roles: ['ADC'], tags: ['PEEL', 'TEAMFIGHT', 'SCALING'], comfortTier: 'S' },
  { id: 'varus', name: 'Varus', roles: ['ADC'], tags: ['POKE', 'PICK'], comfortTier: 'S' },
  { id: 'ezreal', name: 'Ezreal', roles: ['ADC'], tags: ['POKE', 'SCALING'], comfortTier: 'A' },
  { id: 'kalista', name: 'Kalista', roles: ['ADC'], tags: ['PICK', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'jhin', name: 'Jhin', roles: ['ADC'], tags: ['PICK', 'POKE'], comfortTier: 'A' },
  { id: 'ashe', name: 'Ashe', roles: ['ADC', 'SUPPORT'], tags: ['PICK', 'ENGAGE', 'POKE'], comfortTier: 'A' },

  // SUPPORT
  { id: 'rakan', name: 'Rakan', roles: ['SUPPORT'], tags: ['ENGAGE', 'PEEL', 'TEAMFIGHT'], comfortTier: 'S' },
  { id: 'rell', name: 'Rell', roles: ['SUPPORT', 'JUNGLE'], tags: ['ENGAGE', 'TEAMFIGHT'], comfortTier: 'S' },
  { id: 'nautilus', name: 'Nautilus', roles: ['SUPPORT'], tags: ['PICK', 'ENGAGE'], comfortTier: 'A' },
  { id: 'braum', name: 'Braum', roles: ['SUPPORT'], tags: ['PEEL', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'renata', name: 'Renata Glasc', roles: ['SUPPORT'], tags: ['PEEL', 'TEAMFIGHT'], comfortTier: 'A' },
  { id: 'alistar', name: 'Alistar', roles: ['SUPPORT'], tags: ['ENGAGE', 'PEEL'], comfortTier: 'A' },
  { id: 'poppy', name: 'Poppy', roles: ['SUPPORT', 'JUNGLE', 'TOP'], tags: ['PEEL', 'PICK'], comfortTier: 'A' },
];

export const CLOUD9_PROFILE: TeamProfile = {
  id: 'c9',
  name: 'Cloud9',
  shortCode: 'C9',
  accentHex: '#00AEEF',
  comfortChampions: {
    TOP: ['rumble', 'ksante', 'jax', 'ambessa'],
    JUNGLE: ['vi', 'viego', 'skarner', 'nocturne'],
    MID: ['yone', 'ahri', 'azir', 'sylas'],
    ADC: ['kaisa', 'xayah', 'kalista', 'ezreal'],
    SUPPORT: ['rakan', 'rell', 'nautilus', 'poppy'],
  },
  macro: {
    teamId: 'c9',
    voidgrubPriorityPct: 68,
    dragonPriorityPct: 54,
    heraldConversionPct: 72,
    blueSideWinRatePct: 64,
    redSideWinRatePct: 51,
    goldLeadAt20ConversionPct: 78,
    avgGameDurationMin: 31.4,
    primaryIdentity: 'PICK',
  },
};

export const TEAM_LIQUID_PROFILE: TeamProfile = {
  id: 'tl',
  name: 'Team Liquid',
  shortCode: 'TL',
  accentHex: '#2563EB',
  comfortChampions: {
    TOP: ['ksante', 'gnar', 'ornn', 'renekton'],
    JUNGLE: ['sejuani', 'skarner', 'maokai', 'vi'],
    MID: ['azir', 'orianna', 'taliyah', 'syndra'],
    ADC: ['varus', 'xayah', 'ashe', 'jhin'],
    SUPPORT: ['rell', 'braum', 'renata', 'alistar'],
  },
  macro: {
    teamId: 'tl',
    voidgrubPriorityPct: 52,
    dragonPriorityPct: 71,
    heraldConversionPct: 63,
    blueSideWinRatePct: 61,
    redSideWinRatePct: 56,
    goldLeadAt20ConversionPct: 81,
    avgGameDurationMin: 33.8,
    primaryIdentity: 'TEAMFIGHT',
  },
};

const GAME_1: GameDraft = {
  gameNumber: 1,
  blueTeamId: 'c9',
  redTeamId: 'tl',
  blueBans: ['scarner', 'varus', 'orianna', 'braum', 'gnar'].map((id) =>
    id === 'scarner' ? 'skarner' : id
  ),
  redBans: ['yone', 'rumble', 'kalista', 'poppy', 'ambessa'],
  bluePicks: [
    { side: 'BLUE', role: 'TOP', championId: 'ksante' },
    { side: 'BLUE', role: 'JUNGLE', championId: 'vi' },
    { side: 'BLUE', role: 'MID', championId: 'ahri' },
    { side: 'BLUE', role: 'ADC', championId: 'kaisa' },
    { side: 'BLUE', role: 'SUPPORT', championId: 'rakan' },
  ],
  redPicks: [
    { side: 'RED', role: 'TOP', championId: 'renekton' },
    { side: 'RED', role: 'JUNGLE', championId: 'sejuani' },
    { side: 'RED', role: 'MID', championId: 'azir' },
    { side: 'RED', role: 'ADC', championId: 'xayah' },
    { side: 'RED', role: 'SUPPORT', championId: 'rell' },
  ],
  winner: 'BLUE',
  completed: true,
};

const GAME_2: GameDraft = {
  gameNumber: 2,
  blueTeamId: 'tl',
  redTeamId: 'c9',
  blueBans: ['rumble', 'yone', 'viego', 'alistar', 'ezreal'],
  redBans: ['skarner', 'varus', 'taliyah', 'renata', 'syndra'],
  bluePicks: [
    { side: 'BLUE', role: 'TOP', championId: 'gnar' },
    { side: 'BLUE', role: 'JUNGLE', championId: 'maokai' },
    { side: 'BLUE', role: 'MID', championId: 'orianna' },
    { side: 'BLUE', role: 'ADC', championId: 'ashe' },
    { side: 'BLUE', role: 'SUPPORT', championId: 'braum' },
  ],
  redPicks: [
    { side: 'RED', role: 'TOP', championId: 'jax' },
    { side: 'RED', role: 'JUNGLE', championId: 'nocturne' },
    { side: 'RED', role: 'MID', championId: 'sylas' },
    { side: 'RED', role: 'ADC', championId: 'kalista' },
    { side: 'RED', role: 'SUPPORT', championId: 'nautilus' },
  ],
  winner: 'BLUE',
  completed: true,
};

const EMPTY_GAME = (gameNumber: number, blueTeamId: string, redTeamId: string): GameDraft => ({
  gameNumber,
  blueTeamId,
  redTeamId,
  blueBans: [null, null, null, null, null],
  redBans: [null, null, null, null, null],
  bluePicks: Array.from({ length: 5 }, () => ({ side: 'BLUE', championId: null })),
  redPicks: Array.from({ length: 5 }, () => ({ side: 'RED', championId: null })),
  completed: false,
});

const INITIAL_LOCKED_IDS = [
  ...GAME_1.bluePicks.map((s) => s.championId!),
  ...GAME_1.redPicks.map((s) => s.championId!),
  ...GAME_2.bluePicks.map((s) => s.championId!),
  ...GAME_2.redPicks.map((s) => s.championId!),
];

export const MOCK_SERIES_BO5: FearlessSeriesState = {
  id: 'c9-vs-tl-scrim-bo5',
  title: 'Cloud9 vs. Team Liquid — Fearless Bo5 (Game 3 Prep)',
  format: 'BO5',
  currentGameIndex: 2, // Lands directly on Game 3 with 20 champions locked
  blueTeam: CLOUD9_PROFILE,
  redTeam: TEAM_LIQUID_PROFILE,
  games: [
    GAME_1,
    GAME_2,
    EMPTY_GAME(3, 'c9', 'tl'),
    EMPTY_GAME(4, 'tl', 'c9'),
    EMPTY_GAME(5, 'c9', 'tl'),
  ],
  fearlessLockedIds: INITIAL_LOCKED_IDS,
  scenarioLabel: 'Live Series 1–1',
};
