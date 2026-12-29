import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import type { TeamProfile } from '@fearlessforge/shared';

interface MacroFingerprintProps {
  blueTeam: TeamProfile;
  redTeam: TeamProfile;
}

export function MacroFingerprint({ blueTeam, redTeam }: MacroFingerprintProps) {
  const data = [
    {
      metric: 'Voidgrubs',
      [blueTeam.shortCode]: blueTeam.macro.voidgrubPriorityPct,
      [redTeam.shortCode]: redTeam.macro.voidgrubPriorityPct,
    },
    {
      metric: 'Dragons',
      [blueTeam.shortCode]: blueTeam.macro.dragonPriorityPct,
      [redTeam.shortCode]: redTeam.macro.dragonPriorityPct,
    },
    {
      metric: 'Herald Conv.',
      [blueTeam.shortCode]: blueTeam.macro.heraldConversionPct,
      [redTeam.shortCode]: redTeam.macro.heraldConversionPct,
    },
    {
      metric: '20m Gold Conv.',
      [blueTeam.shortCode]: blueTeam.macro.goldLeadAt20ConversionPct,
      [redTeam.shortCode]: redTeam.macro.goldLeadAt20ConversionPct,
    },
    {
      metric: 'Blue WR',
      [blueTeam.shortCode]: blueTeam.macro.blueSideWinRatePct,
      [redTeam.shortCode]: redTeam.macro.blueSideWinRatePct,
    },
    {
      metric: 'Red WR',
      [blueTeam.shortCode]: blueTeam.macro.redSideWinRatePct,
      [redTeam.shortCode]: redTeam.macro.redSideWinRatePct,
    },
  ];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <BarChart3 className="h-4 w-4" />
          <span>Macro Tendency Fingerprint</span>
        </div>
        <span className="text-[11px] text-slate-400">
          {blueTeam.shortCode} {blueTeam.macro.avgGameDurationMin}m vs{' '}
          {redTeam.shortCode} {redTeam.macro.avgGameDurationMin}m
        </span>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="metric"
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              unit="%"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
            />
            <Legend
              wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
            />
            <Bar
              dataKey={blueTeam.shortCode}
              fill="#38bdf8"
              radius={[4, 4, 0, 0]}
              maxBarSize={22}
            />
            <Bar
              dataKey={redTeam.shortCode}
              fill="#fb7185"
              radius={[4, 4, 0, 0]}
              maxBarSize={22}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
