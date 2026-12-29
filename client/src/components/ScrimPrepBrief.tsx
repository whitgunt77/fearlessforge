import { useState } from 'react';
import { Check, ClipboardCopy, FileText, Sparkles } from 'lucide-react';
import type {
  Champion,
  FearlessSeriesState,
  Role,
  ScrimPrepBrief as ScrimPrepBriefData,
  TeamProfile,
} from '@fearlessforge/shared';

interface ScrimPrepBriefProps {
  series: FearlessSeriesState;
  targetTeam: TeamProfile;
  championsById: Record<string, Champion>;
}

function buildBrief(
  series: FearlessSeriesState,
  targetTeam: TeamProfile,
  championsById: Record<string, Champion>
): ScrimPrepBriefData {
  const lockedSet = new Set(series.fearlessLockedIds);
  const currentGame = series.games[series.currentGameIndex];

  // Pick top remaining comfort champions across roles as priority bans
  const candidateBans: { championId: string; championName: string; reason: string }[] = [];
  const roles = Object.keys(targetTeam.comfortChampions) as Role[];

  for (const role of roles) {
    const remaining = (targetTeam.comfortChampions[role] ?? []).filter(
      (id) => !lockedSet.has(id)
    );
    if (remaining.length > 0 && candidateBans.length < 3) {
      const topId = remaining[0];
      const champ = championsById[topId];
      candidateBans.push({
        championId: topId,
        championName: champ?.name ?? topId,
        reason: `Top remaining ${role} comfort pick (${champ?.tags.slice(0, 2).join(' / ') ?? 'Flex'}).`,
      });
    }
  }

  // Danger flex picks: available champions that can flex 2+ roles
  const dangerFlexPicks = Object.values(championsById)
    .filter((c) => c.roles.length >= 2 && !lockedSet.has(c.id))
    .slice(0, 4)
    .map((c) => `${c.name} (${c.roles.join('/')})`);

  const objectiveFocus =
    targetTeam.macro.dragonPriorityPct >= targetTeam.macro.voidgrubPriorityPct
      ? `Contest Dragon spawn early—${targetTeam.shortCode} favors stacking drakes (${targetTeam.macro.dragonPriorityPct}% priority).`
      : `Mirror Voidgrubs—${targetTeam.shortCode} prioritizes top-side tempo (${targetTeam.macro.voidgrubPriorityPct}% priority).`;

  return {
    generatedAtIso: new Date().toISOString(),
    nextGameNumber: currentGame.gameNumber,
    targetTeamName: targetTeam.name,
    topBans: candidateBans,
    dangerFlexPicks,
    expectedWinCondition: `${targetTeam.shortCode} leans into ${targetTeam.macro.primaryIdentity} comps with a ${targetTeam.macro.goldLeadAt20ConversionPct}% 20-minute gold-lead conversion rate.`,
    keyObjectiveCall: objectiveFocus,
  };
}

export function ScrimPrepBrief({
  series,
  targetTeam,
  championsById,
}: ScrimPrepBriefProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const brief = buildBrief(series, targetTeam, championsById);

  function copyAsMarkdown() {
    const lines = [
      `## Game ${brief.nextGameNumber} Scrim Prep Brief — vs. ${brief.targetTeamName}`,
      `**Fearless Locked:** ${series.fearlessLockedIds.length} champions`,
      '',
      '### Top 3 Target Bans',
      ...brief.topBans.map((b, i) => `${i + 1}. **${b.championName}** — ${b.reason}`),
      '',
      `**Danger Flex Picks:** ${brief.dangerFlexPicks.join(', ') || 'None remaining'}`,
      `**Expected Win Condition:** ${brief.expectedWinCondition}`,
      `**Key Objective Call:** ${brief.keyObjectiveCall}`,
    ].join('\n');

    navigator.clipboard.writeText(lines);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-xl border border-cyan-500/30 bg-slate-900/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <FileText className="h-4 w-4" />
          <span>Scrim Prep Brief</span>
        </div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center gap-1.5 rounded-md bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {open ? 'Hide Brief' : 'Generate Brief'}
        </button>
      </div>

      {open && (
        <div className="mt-4 space-y-3 rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div>
              <p className="font-bold text-white">
                Game {brief.nextGameNumber} Desk Card vs. {brief.targetTeamName}
              </p>
              <p className="text-[11px] text-slate-400">
                {series.fearlessLockedIds.length} champions globally locked
              </p>
            </div>
            <button
              onClick={copyAsMarkdown}
              className="flex items-center gap-1 rounded border border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-3 w-3" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-rose-300">
              Top 3 Target Bans
            </p>
            <ul className="space-y-1 text-slate-200">
              {brief.topBans.map((ban, idx) => (
                <li key={ban.championId}>
                  <span className="font-semibold text-white">
                    {idx + 1}. {ban.championName}
                  </span>{' '}
                  <span className="text-slate-400">— {ban.reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              Danger Flex Picks
            </p>
            <p className="text-slate-300">
              {brief.dangerFlexPicks.join(' · ') || 'No flex threats remaining.'}
            </p>
          </div>

          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              Expected Win Condition
            </p>
            <p className="text-slate-300">{brief.expectedWinCondition}</p>
          </div>

          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Key Objective Call
            </p>
            <p className="text-slate-300">{brief.keyObjectiveCall}</p>
          </div>
        </div>
      )}
    </div>
  );
}
