/**
 * SAMPLE DEMONSTRATION DATA ONLY.
 * Clearly labeled as illustrative placeholder data for future backend integration.
 * Does not represent actual American Private Equity Group funds, balances, or returns.
 */
export const INVESTOR_DEMO_DATA = {
  isSampleData: true,
  disclaimer:
    'Sample demonstration figures for interface preview only. Connect your investor portal API to load live account data.',
  summary: {
    portfolioLabel: 'Sample Portfolio Overview',
    totalValue: 4850000,
    committedCapital: 4200000,
    uncalledCapital: 650000,
    periodChangeLabel: 'Sample Illustrative Trend',
    asOfDate: 'Demo Snapshot · Q4',
  },
  performanceSeries: [
    { period: 'Q1', indexValue: 100, benchmark: 100 },
    { period: 'Q2', indexValue: 104, benchmark: 102 },
    { period: 'Q3', indexValue: 107, benchmark: 104 },
    { period: 'Q4', indexValue: 111, benchmark: 106 },
    { period: 'Q1+', indexValue: 115, benchmark: 108 },
    { period: 'Q2+', indexValue: 119, benchmark: 110 },
  ],
  allocation: [
    { name: 'Selected Asset Class A (Sample)', value: 44, amount: 2134000, color: '#123244' },
    { name: 'Selected Asset Class B (Sample)', value: 32, amount: 1552000, color: '#1E4962' },
    { name: 'Long-Term Reserve (Sample)', value: 24, amount: 1164000, color: '#5A89A8' },
  ],
  holdings: [
    {
      id: 'hold-1',
      title: 'Sample Long-Term Holding I',
      category: 'Selected Asset Class A (Demo)',
      allocationPct: '44%',
      valuation: 2134000,
      status: 'Active Hold',
      horizon: 'Long-Term',
    },
    {
      id: 'hold-2',
      title: 'Sample Long-Term Holding II',
      category: 'Selected Asset Class B (Demo)',
      allocationPct: '32%',
      valuation: 1552000,
      status: 'Active Hold',
      horizon: 'Long-Term',
    },
    {
      id: 'hold-3',
      title: 'Sample Capital Reserve',
      category: 'Liquidity & Reserve (Demo)',
      allocationPct: '24%',
      valuation: 1164000,
      status: 'Available',
      horizon: 'Flexible',
    },
  ],
  history: [
    {
      id: 'tx-1',
      title: 'Sample Capital Contribution',
      date: 'Oct 15, 2026',
      type: 'Contribution',
      amount: 350000,
      status: 'Demo Completed',
    },
    {
      id: 'tx-2',
      title: 'Sample Quarterly Allocation Review',
      date: 'Sep 30, 2026',
      type: 'Statement',
      amount: 0,
      status: 'Demo Recorded',
    },
    {
      id: 'tx-3',
      title: 'Sample Initial Commitment',
      date: 'Jun 02, 2026',
      type: 'Commitment',
      amount: 1200000,
      status: 'Demo Completed',
    },
  ],
  documents: [
    {
      id: 'doc-1',
      title: 'Sample Quarterly Partner Summary',
      category: 'Quarterly Report (Demo)',
      date: 'Q4 · Sample PDF',
      size: '1.4 MB',
    },
    {
      id: 'doc-2',
      title: 'Sample Capital Account Statement',
      category: 'Account Statement (Demo)',
      date: 'Oct · Sample PDF',
      size: '840 KB',
    },
    {
      id: 'doc-3',
      title: 'Sample Long-Term Mandate Overview',
      category: 'Governance Brief (Demo)',
      date: 'Annual · Sample PDF',
      size: '1.1 MB',
    },
  ],
};
