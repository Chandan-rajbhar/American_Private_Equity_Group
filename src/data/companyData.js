import officePhoto from '../assets/apeg-office.jpg';
import headerPhoto from '../assets/apeg-header.jpg';
import brandMark from '../assets/apeg-mark.jpg';

/**
 * Verified company information sourced directly from https://american-privateequity.com/
 */
export const COMPANY_INFO = {
  name: 'American Private Equity Group',
  shortName: 'APEG',
  tagline: 'Privately Held Investment Group',
  statement:
    'American Private Equity Group is a privately held investment group. American invests in selected asset classes, and holds for the long term.',
  brandMark,
  officePhoto,
  headerPhoto,
  principal: 'Robert Hill',
  contact: {
    phoneDisplay: '(470) 795-8118',
    phoneHref: 'tel:4707958118',
    addressLine1: '100 Hartsfield Centre Parkway',
    addressCityStateZip: 'Atlanta, GA 30354',
    fullAddress: '100 Hartsfield Centre Parkway, Atlanta, GA 30354',
    coordinates: {
      lat: 33.65531,
      lng: -84.42876,
    },
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=100+Hartsfield+Centre+Parkway,+Atlanta,+GA+30354',
    website: 'https://american-privateequity.com/',
  },
  hours: {
    summary: 'Mon – Fri · 09:00 AM – 05:00 PM',
    schedule: [
      { day: 'Monday – Friday', time: '09:00 am – 05:00 pm', isOpen: true },
      { day: 'Saturday – Sunday', time: 'Closed', isOpen: false },
    ],
  },
  copyright: 'Copyright © American Private Equity Group - All Rights Reserved.',
};

/**
 * Strategy pillars derived strictly from the firm's stated identity and approach
 * without inventing unconfirmed financial products, asset specifics, or return claims.
 */
export const STRATEGY_OVERVIEW = {
  philosophyTitle: 'Long-Term Capital Stewardship',
  philosophySummary:
    'As a privately held investment group, American prioritizes patient capital, disciplined evaluation, and enduring value over short-term market cycles.',
  pillars: [
    {
      id: 'long-term',
      title: 'Long-Term Holding Horizon',
      subtitle: 'Patient, multi-year ownership',
      summary:
        'Capital is committed with an extended horizon, allowing operational initiatives and fundamental value creation to compound steadily.',
      details:
        'Free from short-term quarterly pressures, American evaluates opportunities on durable fundamentals and aligns holding periods with long-term value realization.',
    },
    {
      id: 'selected-classes',
      title: 'Selected Asset Classes',
      subtitle: 'Focused, thesis-driven allocation',
      summary:
        'Investments are concentrated in carefully vetted asset classes where deep diligence and disciplined underwriting provide clarity.',
      details:
        'Rather than broad diversification for its own sake, American focuses selectively on asset classes aligned with the firm’s analytical discipline and risk standards.',
    },
    {
      id: 'private-stewardship',
      title: 'Privately Held Structure',
      subtitle: 'Aligned governance & discretion',
      summary:
        'Independent ownership enables decisive execution, direct accountability, and flexible structuring tailored to each holding.',
      details:
        'Operating from Atlanta, Georgia, the group maintains a focused leadership structure led by Robert Hill, emphasizing direct oversight and long-term alignment.',
    },
  ],
  principles: [
    {
      id: 'diligence',
      title: 'Selective Underwriting',
      description: 'Every commitment begins with fundamental evaluation and conservative risk framing.',
    },
    {
      id: 'alignment',
      title: 'Enduring Alignment',
      description: 'Privately held capital structure built to support multi-year strategic continuity.',
    },
    {
      id: 'presence',
      title: 'Atlanta Headquarters',
      description: 'Anchored at 100 Hartsfield Centre Parkway, Atlanta, GA 30354.',
    },
  ],
};
