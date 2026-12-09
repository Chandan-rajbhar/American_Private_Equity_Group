/**
 * Authentication service layer ready for REST/OAuth backend integration.
 * Currently operates as an explicit local demonstration session (not persistent or encrypted auth).
 */
const delay = (ms = 650) => new Promise((resolve) => setTimeout(resolve, ms));

const DEMO_USER_TEMPLATE = {
  id: 'demo-investor-01',
  name: 'Alex Morgan',
  email: 'partner@example.com',
  organization: 'Private Capital Partner (Demo)',
  phone: '(404) 555-0148',
  location: 'Atlanta, GA',
  role: 'Investor Preview',
  isDemoSession: true,
};

export const authService = {
  async login({ email, password }) {
    await delay(700);
    if (!email || !password) {
      throw new Error('Please provide both email and password.');
    }
    return {
      user: {
        ...DEMO_USER_TEMPLATE,
        email: email.trim(),
        name: email.includes('robert') ? 'Robert Hill' : DEMO_USER_TEMPLATE.name,
      },
      mode: 'demo-local',
    };
  },

  async register({ fullName, email, organization, password }) {
    await delay(800);
    if (!fullName || !email || !password) {
      throw new Error('Please complete all required registration fields.');
    }
    return {
      user: {
        ...DEMO_USER_TEMPLATE,
        id: `demo-${Date.now()}`,
        name: fullName.trim(),
        email: email.trim(),
        organization: organization?.trim() || 'Private Partner (Demo)',
      },
      mode: 'demo-local',
    };
  },

  async requestPasswordReset({ email }) {
    await delay(650);
    if (!email) {
      throw new Error('Enter your email address to request a reset link.');
    }
    return {
      sent: true,
      message: `Demonstration notice: If ${email.trim()} exists once backend auth is connected, a reset email will be sent.`,
    };
  },

  async updateProfile(currentUser, updates) {
    await delay(500);
    return {
      ...currentUser,
      ...updates,
    };
  },

  async logout() {
    await delay(250);
    return { success: true };
  },
};
