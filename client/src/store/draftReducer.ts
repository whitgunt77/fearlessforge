import type {
    Champion,
    FearlessSeriesState,
    GameDraft,
    PivotAlert,
    Role,
    SeriesFormat,
    Side,
    TeamProfile,
} from '@fearlessforge/shared';

export type DraftAction =
    | {
    type: 'SET_BAN';
    side: Side;
    slotIndex: number; // 0–4
    championId: string | null;
}
    | {
    type: 'SET_PICK';
    side: Side;
    slotIndex: number; // 0–4
    championId: string | null;
    role?: Role;
}
    | {
    type: 'COMPLETE_GAME';
    winner: Side;
}
    | {
    type: 'SELECT_GAME';
    gameIndex: number;
}
    | {
    type: 'SWAP_SIDES_CURRENT_GAME';
}
    | {
    type: 'RESET_CURRENT_GAME';
}
    | {
    type: 'BRANCH_SCENARIO';
    label: string;
}
    | {
    type: 'LOAD_SERIES';
    state: FearlessSeriesState;
};

const EMPTY_SLOTS = (side: Side) =>
    Array.from({ length: 5 }, () => ({ side, championId: null as string | null }));

export function createEmptyGame(
    gameNumber: number,
    blueTeamId: string,
    redTeamId: string
): GameDraft {
    return {
        gameNumber,
        blueTeamId,
        redTeamId,
        blueBans: [null, null, null, null, null],
        redBans: [null, null, null, null, null],
        bluePicks: EMPTY_SLOTS('BLUE'),
        redPicks: EMPTY_SLOTS('RED'),
        completed: false,
    };
}

export function createInitialSeriesState(
    id: string,
    title: string,
    format: SeriesFormat,
    blueTeam: TeamProfile,
    redTeam: TeamProfile
): FearlessSeriesState {
    const totalGames = format === 'BO5' ? 5 : 3;
    const games = Array.from({ length: totalGames }, (_, i) =>
        createEmptyGame(i + 1, blueTeam.id, redTeam.id)
    );

    return {
        id,
        title,
        format,
        currentGameIndex: 0,
        blueTeam,
        redTeam,
        games,
        fearlessLockedIds: [],
    };
}

/** Collects all champion IDs picked in earlier completed games */
export function computeFearlessLockedIds(games: GameDraft[]): string[] {
    const locked = new Set<string>();
    for (const game of games) {
        if (!game.completed) continue;
        for (const slot of game.bluePicks) {
            if (slot.championId) locked.add(slot.championId);
        }
        for (const slot of game.redPicks) {
            if (slot.championId) locked.add(slot.championId);
        }
    }
    return Array.from(locked);
}

/** Collects all champion IDs already banned or picked in a single game */
export function getUsedIdsInGame(game: GameDraft): Set<string> {
    const used = new Set<string>();
    for (const id of game.blueBans) if (id) used.add(id);
    for (const id of game.redBans) if (id) used.add(id);
    for (const slot of game.bluePicks) if (slot.championId) used.add(slot.championId);
    for (const slot of game.redPicks) if (slot.championId) used.add(slot.championId);
    return used;
}

export function draftReducer(
    state: FearlessSeriesState,
    action: DraftAction
): FearlessSeriesState {
    const currentGame = state.games[state.currentGameIndex];

    switch (action.type) {
        case 'LOAD_SERIES':
            return action.state;

        case 'SELECT_GAME': {
            const clamped = Math.max(0, Math.min(state.games.length - 1, action.gameIndex));
            return { ...state, currentGameIndex: clamped };
        }

        case 'SET_BAN': {
            if (!currentGame || action.slotIndex < 0 || action.slotIndex > 4) return state;

            // Prevent banning an already-used champion in the same game
            if (action.championId !== null) {
                const used = getUsedIdsInGame(currentGame);
                const existingInSlot =
                    action.side === 'BLUE'
                        ? currentGame.blueBans[action.slotIndex]
                        : currentGame.redBans[action.slotIndex];
                if (action.championId !== existingInSlot && used.has(action.championId)) {
                    return state;
                }
            }

            const nextBans =
                action.side === 'BLUE' ? [...currentGame.blueBans] : [...currentGame.redBans];
            nextBans[action.slotIndex] = action.championId;

            const updatedGame: GameDraft =
                action.side === 'BLUE'
                    ? { ...currentGame, blueBans: nextBans }
                    : { ...currentGame, redBans: nextBans };

            const games = state.games.map((g, idx) =>
                idx === state.currentGameIndex ? updatedGame : g
            );

            return { ...state, games };
        }

        case 'SET_PICK': {
            if (!currentGame || action.slotIndex < 0 || action.slotIndex > 4) return state;

            if (action.championId !== null) {
                // Fearless rule: cannot pick a champion locked in earlier completed games
                if (
                    !currentGame.completed &&
                    state.fearlessLockedIds.includes(action.championId)
                ) {
                    return state;
                }

                // Prevent duplicate pick/ban in the same game
                const used = getUsedIdsInGame(currentGame);
                const existingInSlot =
                    action.side === 'BLUE'
                        ? currentGame.bluePicks[action.slotIndex].championId
                        : currentGame.redPicks[action.slotIndex].championId;
                if (action.championId !== existingInSlot && used.has(action.championId)) {
                    return state;
                }
            }

            const nextPicks =
                action.side === 'BLUE'
                    ? currentGame.bluePicks.map((slot, idx) =>
                        idx === action.slotIndex
                            ? {
                                ...slot,
                                championId: action.championId,
                                role: action.role ?? slot.role,
                            }
                            : slot
                    )
                    : currentGame.redPicks.map((slot, idx) =>
                        idx === action.slotIndex
                            ? {
                                ...slot,
                                championId: action.championId,
                                role: action.role ?? slot.role,
                            }
                            : slot
                    );

            const updatedGame: GameDraft =
                action.side === 'BLUE'
                    ? { ...currentGame, bluePicks: nextPicks }
                    : { ...currentGame, redPicks: nextPicks };

            const games = state.games.map((g, idx) =>
                idx === state.currentGameIndex ? updatedGame : g
            );

            return {
                ...state,
                games,
                fearlessLockedIds: computeFearlessLockedIds(games),
            };
        }

        case 'COMPLETE_GAME': {
            if (!currentGame) return state;

            const updatedGame: GameDraft = {
                ...currentGame,
                winner: action.winner,
                completed: true,
            };

            const games = state.games.map((g, idx) =>
                idx === state.currentGameIndex ? updatedGame : g
            );

            const nextIndex = Math.min(state.currentGameIndex + 1, state.games.length - 1);

            return {
                ...state,
                games,
                currentGameIndex: nextIndex,
                fearlessLockedIds: computeFearlessLockedIds(games),
            };
        }

        case 'SWAP_SIDES_CURRENT_GAME': {
            if (!currentGame || currentGame.completed) return state;

            const updatedGame: GameDraft = {
                ...currentGame,
                blueTeamId: currentGame.redTeamId,
                redTeamId: currentGame.blueTeamId,
                blueBans: currentGame.redBans,
                redBans: currentGame.blueBans,
                bluePicks: currentGame.redPicks.map((s) => ({ ...s, side: 'BLUE' })),
                redPicks: currentGame.bluePicks.map((s) => ({ ...s, side: 'RED' })),
            };

            const games = state.games.map((g, idx) =>
                idx === state.currentGameIndex ? updatedGame : g
            );

            return { ...state, games };
        }

        case 'RESET_CURRENT_GAME': {
            if (!currentGame) return state;

            const resetGame = createEmptyGame(
                currentGame.gameNumber,
                currentGame.blueTeamId,
                currentGame.redTeamId
            );

            const games = state.games.map((g, idx) =>
                idx === state.currentGameIndex ? resetGame : g
            );

            return {
                ...state,
                games,
                fearlessLockedIds: computeFearlessLockedIds(games),
            };
        }

        case 'BRANCH_SCENARIO':
            return {
                ...state,
                scenarioLabel: action.label,
            };

        default:
            return state;
    }
}

/**
 * Generates live Pivot Alerts when Fearless lockouts strip a team's comfort picks
 */
export function generatePivotAlerts(
    state: FearlessSeriesState,
    championsById: Record<string, Champion>
): PivotAlert[] {
    const lockedSet = new Set(state.fearlessLockedIds);
    const alerts: PivotAlert[] = [];
    const teams: TeamProfile[] = [state.blueTeam, state.redTeam];

    for (const team of teams) {
        const roles = Object.keys(team.comfortChampions) as Role[];
        for (const role of roles) {
            const comfortPool = team.comfortChampions[role] ?? [];
            const lockedComfort = comfortPool.filter((id) => lockedSet.has(id));

            if (lockedComfort.length >= 2) {
                const triggerId = lockedComfort[lockedComfort.length - 1];
                const names = lockedComfort
                    .map((id) => championsById[id]?.name ?? id)
                    .join(', ');

                alerts.push({
                    id: `${team.id}-${role}-comfort`,
                    teamId: team.id,
                    severity: lockedComfort.length >= 3 ? 'CRITICAL' : 'WARNING',
                    headline: `${team.shortCode} ${role} lost ${lockedComfort.length} comfort picks`,
                    detail: `${names} are locked out by Fearless rules—expect a flex or secondary identity shift.`,
                    triggeredByChampionId: triggerId,
                    affectedRole: role,
                });
            }
        }
    }

    return alerts;
}
