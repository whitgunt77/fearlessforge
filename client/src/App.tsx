import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  RotateCcw,
  Shield,
  Swords,
} from 'lucide-react';
import type {
  Champion,
  FearlessSeriesState,
  Role,
  Side,
} from '@fearlessforge/shared';
import {
  draftReducer,
  generatePivotAlerts,
  getUsedIdsInGame,
} from './store/draftReducer';
import { MacroFingerprint } from './components/MacroFingerprint';
import { ScrimPrepBrief } from './components/ScrimPrepBrief';

type ActiveSlot = {
  kind: 'BAN' | 'PICK';
  side: Side;
  slotIndex: number;
};

const ROLES: Role[] = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function App() {
  const [series, setSeries] = useState<FearlessSeriesState | null>(null);
  const [champions, setChampions] = useState<Champion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<Role | 'ALL'>('ALL');
  const [alertTeamFilter, setAlertTeamFilter] = useState<string>('ALL');
  const [activeSlot, setActiveSlot] = useState<ActiveSlot>({
    kind: 'PICK',
    side: 'BLUE',
    slotIndex: 0,
  });

  function dispatch(action: Parameters<typeof draftReducer>[1]) {
    setSeries((prev) => (prev ? draftReducer(prev, action) : prev));
  }

  useEffect(() => {
    async function load() {
      try {
        const [seriesRes, champsRes] = await Promise.all([
          fetch(`${API_BASE}/api/series/sample`),
          fetch(`${API_BASE}/api/champions`),
        ]);

        if (!seriesRes.ok || !champsRes.ok) {
          throw new Error('Failed to reach FearlessForge API server.');
        }

        const [seriesData, champsData] = await Promise.all([
          seriesRes.json() as Promise<FearlessSeriesState>,
          champsRes.json() as Promise<Champion[]>,
        ]);

        setSeries(seriesData);
        setChampions(champsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load series data.');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const championsById = useMemo(
    () => Object.fromEntries(champions.map((c) => [c.id, c])),
    [champions]
  );

  const pivotAlerts = useMemo(
    () => (series ? generatePivotAlerts(series, championsById) : []),
    [series, championsById]
  );

  const filteredAlerts = useMemo(() => {
    if (alertTeamFilter === 'ALL') return pivotAlerts;
    return pivotAlerts.filter((a) => a.teamId === alertTeamFilter);
  }, [pivotAlerts, alertTeamFilter]);

  const filteredChampions = useMemo(() => {
    if (roleFilter === 'ALL') return champions;
    return champions.filter((c) => c.roles.includes(roleFilter));
  }, [champions, roleFilter]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
        Loading FearlessForge draft desk...
      </div>
    );
  }

  if (error || !series) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-950 px-6 text-center">
        <p className="text-lg font-semibold text-rose-400">Backend Not Reachable</p>
        <p className="max-w-md text-sm text-slate-400">
          {error ?? 'No series data returned.'} Make sure the Express server is running with{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-cyan-300">npm run dev</code>.
        </p>
      </div>
    );
  }

  const currentGame = series.games[series.currentGameIndex];
  const usedInCurrentGame = getUsedIdsInGame(currentGame);
  const lockedSet = new Set(series.fearlessLockedIds);

  const blueTeam =
    currentGame.blueTeamId === series.blueTeam.id ? series.blueTeam : series.redTeam;
  const redTeam =
    currentGame.redTeamId === series.redTeam.id ? series.redTeam : series.blueTeam;

  function assignChampion(championId: string) {
    if (activeSlot.kind === 'BAN') {
      dispatch({
        type: 'SET_BAN',
        side: activeSlot.side,
        slotIndex: activeSlot.slotIndex,
        championId,
      });
    } else {
      dispatch({
        type: 'SET_PICK',
        side: activeSlot.side,
        slotIndex: activeSlot.slotIndex,
        championId,
      });
    }
  }

  function clearSlot(kind: 'BAN' | 'PICK', side: Side, slotIndex: number) {
    if (kind === 'BAN') {
      dispatch({ type: 'SET_BAN', side, slotIndex, championId: null });
    } else {
      dispatch({ type: 'SET_PICK', side, slotIndex, championId: null });
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
              <Swords className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">FearlessForge</h1>
              <p className="text-xs text-slate-400">{series.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {series.games.map((g, idx) => {
              const active = idx === series.currentGameIndex;
              return (
                <button
                  key={g.gameNumber}
                  onClick={() => dispatch({ type: 'SELECT_GAME', gameIndex: idx })}
                  className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span>G{g.gameNumber}</span>
                  {g.completed && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-cyan-300">
                Game {currentGame.gameNumber}
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <Lock className="h-3.5 w-3.5" />
                {series.fearlessLockedIds.length} Fearless Locked
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch({ type: 'SWAP_SIDES_CURRENT_GAME' })}
                disabled={currentGame.completed}
                className="rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 disabled:opacity-40"
              >
                Swap Sides
              </button>
              <button
                onClick={() => dispatch({ type: 'RESET_CURRENT_GAME' })}
                className="flex items-center gap-1 rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-rose-500/60 hover:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              {!currentGame.completed && (
                <>
                  <button
                    onClick={() => dispatch({ type: 'COMPLETE_GAME', winner: 'BLUE' })}
                    className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                  >
                    Lock {blueTeam.shortCode} Win
                  </button>
                  <button
                    onClick={() => dispatch({ type: 'COMPLETE_GAME', winner: 'RED' })}
                    className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                  >
                    Lock {redTeam.shortCode} Win
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {(['BLUE', 'RED'] as Side[]).map((side) => {
              const team = side === 'BLUE' ? blueTeam : redTeam;
              const bans = side === 'BLUE' ? currentGame.blueBans : currentGame.redBans;
              const picks = side === 'BLUE' ? currentGame.bluePicks : currentGame.redPicks;
              const accent = side === 'BLUE' ? 'border-sky-500/40' : 'border-rose-500/40';
              const badge =
                side === 'BLUE'
                  ? 'bg-sky-500/20 text-sky-300'
                  : 'bg-rose-500/20 text-rose-300';

              return (
                <div
                  key={side}
                  className={`rounded-xl border ${accent} bg-slate-900/70 p-4`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`rounded px-2 py-0.5 text-xs font-bold ${badge}`}>
                        {side}
                      </span>
                      <h2 className="text-sm font-semibold text-white">{team.name}</h2>
                    </div>
                    <span className="text-xs text-slate-400">
                      {team.macro.primaryIdentity}
                    </span>
                  </div>

                  <div className="mb-4">
                    <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Bans
                    </p>
                    <div className="grid grid-cols-5 gap-1.5">
                      {bans.map((champId, idx) => {
                        const isSelected =
                          activeSlot.kind === 'BAN' &&
                          activeSlot.side === side &&
                          activeSlot.slotIndex === idx;
                        const champ = champId ? championsById[champId] : null;
                        return (
                          <button
                            key={idx}
                            onClick={() =>
                              setActiveSlot({ kind: 'BAN', side, slotIndex: idx })
                            }
                            onDoubleClick={() => clearSlot('BAN', side, idx)}
                            className={`h-10 rounded border px-1 text-[10px] font-medium transition ${
                              isSelected
                                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                                : 'border-slate-700 bg-slate-950/70 text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            {champ ? champ.name : '—'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Picks
                    </p>
                    {picks.map((slot, idx) => {
                      const isSelected =
                        activeSlot.kind === 'PICK' &&
                        activeSlot.side === side &&
                        activeSlot.slotIndex === idx;
                      const champ = slot.championId ? championsById[slot.championId] : null;
                      return (
                        <button
                          key={idx}
                          onClick={() =>
                            setActiveSlot({ kind: 'PICK', side, slotIndex: idx })
                          }
                          onDoubleClick={() => clearSlot('PICK', side, idx)}
                          className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition ${
                            isSelected
                              ? 'border-cyan-400 bg-cyan-500/15 text-white'
                              : 'border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-600'
                          }`}
                        >
                          <span className="font-medium">
                            {champ ? champ.name : `Pick ${idx + 1}`}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {champ ? champ.tags.slice(0, 2).join(' · ') : slot.role ?? 'OPEN'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Shield className="h-4 w-4 text-cyan-400" />
                <span>
                  Assigning:{' '}
                  <span className="text-cyan-300">
                    {activeSlot.side} {activeSlot.kind} #{activeSlot.slotIndex + 1}
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', ...ROLES] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRoleFilter(r)}
                    className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                      roleFilter === r
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {filteredChampions.map((champ) => {
                const isFearlessLocked =
                  !currentGame.completed && lockedSet.has(champ.id);
                const isUsed = usedInCurrentGame.has(champ.id);
                const disabled =
                  isUsed || (activeSlot.kind === 'PICK' && isFearlessLocked);

                return (
                  <button
                    key={champ.id}
                    disabled={disabled}
                    onClick={() => assignChampion(champ.id)}
                    className={`flex flex-col rounded-lg border px-3 py-2 text-left transition ${
                      isFearlessLocked
                        ? 'cursor-not-allowed border-amber-500/30 bg-amber-950/20 text-amber-200/50'
                        : isUsed
                        ? 'cursor-not-allowed border-slate-800 bg-slate-950/40 text-slate-600'
                        : 'border-slate-700 bg-slate-800/60 text-slate-100 hover:border-cyan-400 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold">{champ.name}</span>
                      {isFearlessLocked && <Lock className="h-3 w-3 text-amber-400" />}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {champ.roles.join('/')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-4">
          <ScrimPrepBrief
            series={series}
            targetTeam={redTeam}
            championsById={championsById}
          />

          <div className="rounded-xl border border-amber-500/30 bg-slate-900/70 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                <span>Pivot Alerts ({filteredAlerts.length})</span>
              </div>
              <div className="flex gap-1">
                {[
                  { id: 'ALL', label: 'ALL' },
                  { id: blueTeam.id, label: blueTeam.shortCode },
                  { id: redTeam.id, label: redTeam.shortCode },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setAlertTeamFilter(tab.id)}
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold transition ${
                      alertTeamFilter === tab.id
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredAlerts.length === 0 ? (
              <p className="text-xs text-slate-400">
                No comfort pools disrupted for this filter yet.
              </p>
            ) : (
              <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                {filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`rounded-lg border p-3 ${
                      alert.severity === 'CRITICAL'
                        ? 'border-rose-500/40 bg-rose-950/25'
                        : 'border-amber-500/30 bg-amber-950/20'
                    }`}
                  >
                    <p className="text-xs font-semibold text-white">{alert.headline}</p>
                    <p className="mt-1 text-[11px] text-slate-300">{alert.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <MacroFingerprint blueTeam={blueTeam} redTeam={redTeam} />
        </aside>
      </main>
    </div>
  );
}
