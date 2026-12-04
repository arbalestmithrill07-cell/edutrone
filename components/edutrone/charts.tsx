"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Chart colors: primary first, then accent, then tints of both (brand rule).
export const chartColors = {
  primary: "var(--brand-primary)",
  accent: "var(--brand-accent)",
  primaryTint: "color-mix(in srgb, var(--brand-primary) 45%, transparent)",
  accentTint: "color-mix(in srgb, var(--brand-accent) 45%, transparent)",
};

const axis = { stroke: "var(--muted-foreground)", fontSize: 12, tickLine: false, axisLine: false } as const;
const tooltipStyle = {
  contentStyle: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    color: "var(--foreground)",
    fontSize: 12,
  },
  cursor: { fill: "color-mix(in srgb, var(--brand-primary) 10%, transparent)" },
};

export function FunnelChart({ data }: { data: { stage: string; count: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="stage" width={80} {...axis} />
        <Tooltip {...tooltipStyle} />
        <Bar dataKey="count" radius={[0, 8, 8, 0]} name="Applicants">
          {data.map((_, i) => (
            <Cell key={i} fill={i === data.length - 1 ? chartColors.accent : chartColors.primary} fillOpacity={1 - i * 0.08} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RevenueChart({ data }: { data: { month: string; billed: number; collected: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ left: -10 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
        <Tooltip {...tooltipStyle} formatter={(v) => `$${Number(v).toLocaleString()}`} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="billed" name="Billed" fill={chartColors.primary} radius={[6, 6, 0, 0]} />
        <Bar dataKey="collected" name="Collected" fill={chartColors.accent} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TrendArea({ data, dataKey, xKey, name }: { data: Record<string, unknown>[]; dataKey: string; xKey: string; name: string }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ left: -20 }}>
        <defs>
          <linearGradient id="fillPrimary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tooltipStyle} />
        <Area type="monotone" dataKey={dataKey} name={name} stroke={chartColors.primary} strokeWidth={2} fill="url(#fillPrimary)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SimpleBar({ data, dataKey, xKey, name, height = 220 }: { data: Record<string, unknown>[]; dataKey: string; xKey: string; name: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ left: -20 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} />
        <Tooltip {...tooltipStyle} />
        <Bar dataKey={dataKey} name={name} radius={[6, 6, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={i === 0 ? chartColors.accent : chartColors.primary} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GradeTrendChart({ data }: { data: { month: string; average: number; target: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ left: -20 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="month" {...axis} />
        <YAxis domain={[60, 100]} {...axis} />
        <Tooltip {...tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Line type="monotone" dataKey="average" name="Class average" stroke={chartColors.primary} strokeWidth={2.5} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="target" name="Target" stroke={chartColors.accent} strokeDasharray="5 5" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
