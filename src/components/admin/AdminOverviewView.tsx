import {
  Users,
  UserCheck,
  FileClock,
  Newspaper,
  CalendarDays,
  HeartHandshake,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { DEMO_GROWTH_SERIES } from '../../data/portalDemoData';
import type { AdminSectionId } from './AdminDashboardLayout';

interface AdminOverviewViewProps {
  onSelectSection: (section: AdminSectionId) => void;
}

export function AdminOverviewView({ onSelectSection }: AdminOverviewViewProps) {
  const { members, applications, articles, events, welfareRequests, auditLogs } = usePortal();

  const totalMembers = members.length;
  const activeMembers = members.filter((m) => m.membershipStatus === 'Active').length;
  const pendingApps = applications.filter((a) => a.status === 'Pending').length;
  const publishedNews = articles.filter((a) => (a.status ?? 'published') === 'published').length;
  const upcomingEvents = events.filter((e) => e.published).length;
  const pendingWelfare = welfareRequests.filter(
    (w) => w.status === 'Submitted' || w.status === 'Under Review',
  ).length;

  const kpiCards: {
    label: string;
    value: number;
    subtext: string;
    icon: typeof Users;
    target: AdminSectionId;
  }[] = [
    {
      label: 'Total Registered Members',
      value: totalMembers,
      subtext: 'Demo registry records',
      icon: Users,
      target: 'members',
    },
    {
      label: 'Active Members',
      value: activeMembers,
      subtext: `${totalMembers ? Math.round((activeMembers / totalMembers) * 100) : 0}% active standing`,
      icon: UserCheck,
      target: 'members',
    },
    {
      label: 'Pending Applications',
      value: pendingApps,
      subtext: 'Awaiting committee review',
      icon: FileClock,
      target: 'applications',
    },
    {
      label: 'Published News Articles',
      value: publishedNews,
      subtext: `${articles.length} total incl. drafts`,
      icon: Newspaper,
      target: 'news',
    },
    {
      label: 'Upcoming Events',
      value: upcomingEvents,
      subtext: 'Published on site & portal',
      icon: CalendarDays,
      target: 'events',
    },
    {
      label: 'Pending Welfare Requests',
      value: pendingWelfare,
      subtext: `${welfareRequests.length} total submissions`,
      icon: HeartHandshake,
      target: 'welfare',
    },
  ];

  /* Membership Statistics by District */
  const districtMap = new Map<string, number>();
  members.forEach((m) => {
    districtMap.set(m.district, (districtMap.get(m.district) ?? 0) + 1);
  });
  const districtStats = Array.from(districtMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const maxDistrictCount = Math.max(1, ...districtStats.map(([, c]) => c));

  /* Welfare Request Statistics by Status */
  const welfareStatuses = ['Submitted', 'Under Review', 'Approved', 'Rejected', 'Completed'] as const;
  const welfareStats = welfareStatuses.map((status) => ({
    status,
    count: welfareRequests.filter((w) => w.status === status).length,
  }));
  const maxWelfareCount = Math.max(1, ...welfareStats.map((w) => w.count));

  /* Growth SVG polyline calculations */
  const maxGrowth = Math.max(...DEMO_GROWTH_SERIES.map((d) => d.total));
  const minGrowth = Math.min(...DEMO_GROWTH_SERIES.map((d) => d.total)) - 200;
  const chartW = 460;
  const chartH = 160;
  const padX = 28;
  const padY = 18;
  const points = DEMO_GROWTH_SERIES.map((d, i) => {
    const x = padX + (i / (DEMO_GROWTH_SERIES.length - 1)) * (chartW - padX * 2);
    const y =
      chartH -
      padY -
      ((d.total - minGrowth) / Math.max(1, maxGrowth - minGrowth)) * (chartH - padY * 2);
    return { ...d, x, y };
  });
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${points[0].x},${chartH - padY} ${polylinePoints} ${points[points.length - 1].x},${chartH - padY}`;

  return (
    <div className="space-y-6">
      {/* Demo Data Notice */}
      <div className="bg-white border border-neutral-200 rounded-sm px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-700">
        <span>
          <strong className="text-[#B51224]">Demo Data Preview:</strong> Summary counts, growth
          trends, and member/welfare statistics below reflect live in-memory demo records until
          Cloud Firestore is connected.
        </span>
        <span className="font-mono text-neutral-500">SLPTSU Admin Console</span>
      </div>

      {/* 6 Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onSelectSection(card.target)}
              className="text-left bg-white border border-neutral-200 hover:border-[#B51224]/60 rounded-sm p-5 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-semibold text-neutral-600">{card.label}</span>
                <Icon className="w-4 h-4 text-[#B51224] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-mono text-3xl font-bold text-[#222222] tabular-nums">
                {card.value}
              </p>
              <p className="text-xs text-neutral-500 mt-1.5">{card.subtext}</p>
            </button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Chart 1: Membership Growth Trend (SVG Area/Line Chart) */}
        <div className="xl:col-span-6 bg-white border border-neutral-200 rounded-sm p-6">
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#222222]">
                Membership Growth Trend (Demo Series)
              </h3>
              <p className="text-xs text-neutral-500">
                Illustrative annual progression across postal districts
              </p>
            </div>
            <span className="font-mono text-xs text-[#B51224] font-semibold">2021–2026</span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartW} ${chartH + 22}`}
              className="w-full h-auto min-w-[320px]"
              role="img"
              aria-label="Membership growth trend chart from 2021 to 2026"
            >
              <defs>
                <linearGradient id="slptsuGrowthFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#B51224" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#B51224" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = padY + (1 - ratio) * (chartH - padY * 2);
                return (
                  <line
                    key={ratio}
                    x1={padX}
                    x2={chartW - padX}
                    y1={y}
                    y2={y}
                    stroke="#E5E5E5"
                    strokeDasharray="3 3"
                  />
                );
              })}

              <polygon points={areaPoints} fill="url(#slptsuGrowthFill)" />
              <polyline
                fill="none"
                stroke="#B51224"
                strokeWidth="2.5"
                points={polylinePoints}
              />

              {points.map((p) => (
                <g key={p.period}>
                  <circle cx={p.x} cy={p.y} r="4" fill="#FFFFFF" stroke="#B51224" strokeWidth="2" />
                  <text
                    x={p.x}
                    y={p.y - 9}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#222222"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {p.total}
                  </text>
                  <text
                    x={p.x}
                    y={chartH + 8}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#737373"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {p.period}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Chart 2: Membership Statistics by District */}
        <div className="xl:col-span-3 bg-white border border-neutral-200 rounded-sm p-6">
          <h3 className="text-sm font-bold text-[#222222] mb-1">
            Membership Statistics
          </h3>
          <p className="text-xs text-neutral-500 mb-5">Active registry by district</p>

          <div className="space-y-3.5">
            {districtStats.map(([district, count]) => (
              <div key={district}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#222222]">{district}</span>
                  <span className="font-mono font-semibold text-[#800D1B] tabular-nums">
                    {count}
                  </span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-xs overflow-hidden">
                  <div
                    className="h-full bg-[#B51224] rounded-xs transition-all duration-200"
                    style={{ width: `${(count / maxDistrictCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Welfare Request Statistics */}
        <div className="xl:col-span-3 bg-white border border-neutral-200 rounded-sm p-6">
          <h3 className="text-sm font-bold text-[#222222] mb-1">
            Welfare Request Statistics
          </h3>
          <p className="text-xs text-neutral-500 mb-5">Breakdown by review status</p>

          <div className="space-y-3.5">
            {welfareStats.map((row) => (
              <div key={row.status}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-[#222222]">{row.status}</span>
                  <span className="font-mono font-semibold text-neutral-700 tabular-nums">
                    {row.count}
                  </span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-xs overflow-hidden">
                  <div
                    className={`h-full rounded-xs transition-all duration-200 ${
                      row.status === 'Approved' || row.status === 'Completed'
                        ? 'bg-emerald-600'
                        : row.status === 'Rejected'
                        ? 'bg-neutral-500'
                        : 'bg-[#800D1B]'
                    }`}
                    style={{ width: `${(row.count / maxWelfareCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Audit Activity Snapshot */}
      <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#222222]">Recent Administrative Activity</h3>
            <p className="text-xs text-neutral-500">Live in-memory audit trail of sensitive actions</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectSection('reports')}
            className="text-xs font-semibold text-[#B51224] hover:underline cursor-pointer"
          >
            View Full Audit Log
          </button>
        </div>
        <div className="divide-y divide-neutral-100">
          {auditLogs.slice(0, 5).map((entry) => (
            <div key={entry.id} className="px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-semibold text-[#222222]">{entry.action}</span>
                <span className="text-neutral-400 mx-1.5">·</span>
                <span className="text-neutral-700">{entry.details}</span>
              </div>
              <div className="text-neutral-500 whitespace-nowrap font-mono tabular-nums">
                {entry.actorName} · {entry.timestamp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
