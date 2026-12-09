import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { FileText, ArrowUpRight, AlertCircle, CheckCircle2, Download } from 'lucide-react';
import { BottomSheet, Button, Card, SampleBadge, SectionHeader, SkeletonCard } from '../components/UI';
import { useDemoAsync } from '../hooks/useDemoAsync';
import { investorService } from '../services/investorService';
import { formatCurrency } from '../utils/formatters';
import { useApp } from '../context/AppContext';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'holdings', label: 'Holdings' },
  { id: 'history', label: 'History' },
  { id: 'reports', label: 'Reports' },
];

export function InvestorPage() {
  const { data, loading, error, reload } = useDemoAsync(investorService.getPortfolioSnapshot);
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedHolding, setSelectedHolding] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);

  if (loading) {
    return (
      <div className="space-y-4">
        <SkeletonCard lines={2} />
        <SkeletonCard lines={4} />
        <SkeletonCard lines={3} />
      </div>
    );
  }

  if (error || !data) {
    return (
      <Card className="space-y-3 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-[#1E4962]" />
        <p className="text-sm font-bold text-[#123244]">Unable to load portal preview</p>
        <p className="text-xs text-[#595959]">{error}</p>
        <Button onClick={reload}>Retry</Button>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Prominent Sample Demonstration Disclaimer */}
      <div className="rounded-2xl border border-[#BAC6D1] bg-[#EBF2F7] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <SampleBadge label="Sample Demonstration Data" />
          <span className="text-[11px] font-bold text-[#1E4962]">{data.summary.asOfDate}</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#123244]">{data.disclaimer}</p>
      </div>

      {/* Mobile Segmented Sub-Navigation */}
      <div className="grid grid-cols-4 gap-1 rounded-2xl bg-slate-200/70 p-1">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl py-2 text-xs font-bold transition-all ${
                active
                  ? 'bg-white text-[#123244] shadow-sm'
                  : 'text-slate-600 hover:text-[#123244]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <Card className="border-none bg-gradient-to-br from-[#123244] to-[#1E4962] p-5 text-white shadow-elevated">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#BAC6D1]">
                {data.summary.portfolioLabel}
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold">
                Demo Only
              </span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold tracking-tight">
              {formatCurrency(data.summary.totalValue)}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-3.5">
              <div>
                <p className="text-[11px] text-[#BAC6D1]">Committed (Sample)</p>
                <p className="mt-0.5 text-sm font-bold">
                  {formatCurrency(data.summary.committedCapital)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#BAC6D1]">Uncalled (Sample)</p>
                <p className="mt-0.5 text-sm font-bold">
                  {formatCurrency(data.summary.uncalledCapital)}
                </p>
              </div>
            </div>
          </Card>

          {/* Performance Trend Chart (Sample) */}
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#123244]">Illustrative Value Index</h3>
                <p className="text-[11px] text-[#595959]">{data.summary.periodChangeLabel}</p>
              </div>
              <span className="rounded-lg bg-[#F4F8FB] px-2 py-1 text-[10px] font-bold text-[#1E4962]">
                Sample Chart
              </span>
            </div>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.performanceSeries} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="apegArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E4962" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#1E4962" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[95, 125]} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="indexValue"
                    name="Sample Index"
                    stroke="#123244"
                    strokeWidth={2.5}
                    fill="url(#apegArea)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Allocation Donut (Sample) */}
          <Card>
            <h3 className="text-sm font-bold text-[#123244]">Allocation Preview (Sample)</h3>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-36 w-36 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.allocation}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={36}
                      outerRadius={56}
                      paddingAngle={3}
                    >
                      {data.allocation.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="min-w-0 flex-1 space-y-2.5">
                {data.allocation.map((slice) => (
                  <div key={slice.name} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: slice.color }}
                      />
                      <span className="truncate text-[#475569]">{slice.name}</span>
                    </div>
                    <span className="shrink-0 font-bold text-[#123244]">{slice.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* HOLDINGS TAB */}
      {activeTab === 'holdings' && (
        <div className="space-y-3">
          <SectionHeader title="Sample Holdings Summary" />
          {data.holdings.map((holding) => (
            <Card
              key={holding.id}
              interactive
              onClick={() => setSelectedHolding(holding)}
              className="flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E4962]">
                  {holding.category}
                </span>
                <h3 className="mt-0.5 truncate text-sm font-bold text-[#123244]">
                  {holding.title}
                </h3>
                <p className="mt-1 text-xs text-[#595959]">
                  {holding.status} · {holding.horizon}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#123244]">
                  {formatCurrency(holding.valuation)}
                </p>
                <p className="text-xs font-bold text-[#1E4962]">{holding.allocationPct}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* HISTORY TAB */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          <SectionHeader title="Sample Activity History" />
          {data.history.map((item) => (
            <Card key={item.id} className="flex items-center justify-between gap-3">
              <div>
                <span className="inline-block rounded-md bg-[#EBF2F7] px-2 py-0.5 text-[10px] font-bold uppercase text-[#123244]">
                  {item.type}
                </span>
                <h3 className="mt-1 text-sm font-bold text-[#123244]">{item.title}</h3>
                <p className="mt-0.5 text-xs text-[#595959]">{item.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#123244]">
                  {item.amount > 0 ? formatCurrency(item.amount) : '—'}
                </p>
                <p className="text-[11px] text-[#1E4962]">{item.status}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* REPORTS TAB */}
      {activeTab === 'reports' && (
        <div className="space-y-3">
          <SectionHeader title="Sample Documents & Reports" />
          {data.documents.map((doc) => (
            <Card
              key={doc.id}
              interactive
              onClick={() => setSelectedDoc(doc)}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#123244]">
                  <FileText className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-[#123244]">{doc.title}</h3>
                  <p className="text-xs text-[#595959]">
                    {doc.date} · {doc.size}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#1E4962]" />
            </Card>
          ))}
        </div>
      )}

      {/* Holding Detail Sheet */}
      <BottomSheet
        open={Boolean(selectedHolding)}
        onClose={() => setSelectedHolding(null)}
        title={selectedHolding?.title}
        subtitle="Sample Holding Placeholder"
      >
        {selectedHolding && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between rounded-xl bg-[#F4F8FB] p-3">
              <span className="text-[#595959]">Illustrative Valuation</span>
              <span className="font-bold text-[#123244]">
                {formatCurrency(selectedHolding.valuation)}
              </span>
            </div>
            <div className="flex justify-between rounded-xl bg-[#F4F8FB] p-3">
              <span className="text-[#595959]">Allocation Weight</span>
              <span className="font-bold text-[#123244]">{selectedHolding.allocationPct}</span>
            </div>
            <div className="flex justify-between rounded-xl bg-[#F4F8FB] p-3">
              <span className="text-[#595959]">Horizon</span>
              <span className="font-bold text-[#123244]">{selectedHolding.horizon}</span>
            </div>
            <p className="text-xs leading-relaxed text-[#595959]">
              This entry is sample demonstration data showing how individual holdings will display
              once integrated with live investor reporting systems.
            </p>
          </div>
        )}
      </BottomSheet>

      {/* Document Preview Sheet */}
      <BottomSheet
        open={Boolean(selectedDoc)}
        onClose={() => setSelectedDoc(null)}
        title={selectedDoc?.title}
        subtitle={selectedDoc?.category}
      >
        {selectedDoc && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#BAC6D1] bg-[#F4F8FB] p-4 text-xs leading-relaxed text-[#123244]">
              <div className="mb-2 flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-4 w-4 text-[#1E4962]" />
                <span>Sample Document Preview</span>
              </div>
              Placeholder investor document ({selectedDoc.date}, {selectedDoc.size}). Connect
              your secure document vault endpoint to serve live PDF files.
            </div>
            <Button
              icon={Download}
              onClick={() => {
                showToast('Sample document preview confirmed (demo mode)', 'success');
                setSelectedDoc(null);
              }}
            >
              Confirm Sample Download
            </Button>
          </div>
        )}
      </BottomSheet>
    </motion.div>
  );
}
