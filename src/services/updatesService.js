import { SAMPLE_UPDATES } from '../data/updatesData';

const delay = (ms = 320) => new Promise((resolve) => setTimeout(resolve, ms));

export const updatesService = {
  async fetchUpdates() {
    await delay(320);
    return SAMPLE_UPDATES;
  },
};
