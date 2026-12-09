const delay = (ms = 650) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Contact & enquiry service prepared for CRM / email API integration.
 */
export const contactService = {
  async submitEnquiry({ name, email, message }) {
    await delay(650);
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      throw new Error('All inquiry fields are required.');
    }
    return {
      referenceId: `APEG-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: 'demo-local',
    };
  },
};
