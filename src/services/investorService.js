import { INVESTOR_DEMO_DATA } from '../data/investorSampleData';

const delay = (ms = 420) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Investor service prepared for future API integration.
 */
export const investorService = {
  async getPortfolioSnapshot() {
    await delay(420);
    return INVESTOR_DEMO_DATA;
  },
};
