export type ServicePackage = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  billing: string;
  features: Record<string, string | boolean>;
  highlight?: boolean;
};

export const featureLabels: Record<string, string> = {
  seats: 'Team members',
  storage: 'Cloud storage',
  support: 'Support',
  analytics: 'Analytics dashboard',
  customBranding: 'Custom branding',
  onboarding: 'Guided onboarding'
};

export const samplePackages: ServicePackage[] = [
  {
    id: 'starter', name: 'Starter', tagline: 'For trying the essentials', price: 499, billing: '/month',
    features: { seats: '1 member', storage: '5 GB', support: 'Email', analytics: false, customBranding: false, onboarding: false }
  },
  {
    id: 'growth', name: 'Growth', tagline: 'For teams ready to grow', price: 999, billing: '/month', highlight: true,
    features: { seats: '5 members', storage: '50 GB', support: 'Priority email', analytics: true, customBranding: false, onboarding: true }
  },
  {
    id: 'scale', name: 'Scale', tagline: 'For established teams', price: 1499, billing: '/month',
    features: { seats: 'Unlimited', storage: '200 GB', support: '24/7 priority', analytics: true, customBranding: true, onboarding: true }
  }
];

// A second fictional dataset demonstrates component reuse (acceptance check).
export const alternatePackages: ServicePackage[] = [
  {
    id: 'lite', name: 'Lite', tagline: 'Simple appointment tools', price: 299, billing: '/month',
    features: { seats: '2 staff', storage: '10 GB', support: 'Email', analytics: false, customBranding: false, onboarding: false }
  },
  {
    id: 'studio', name: 'Studio', tagline: 'For busy service studios', price: 799, billing: '/month', highlight: true,
    features: { seats: '8 staff', storage: '80 GB', support: 'Priority email', analytics: true, customBranding: true, onboarding: true }
  },
  {
    id: 'enterprise', name: 'Enterprise', tagline: 'Flexible operations', price: 1299, billing: '/month',
    features: { seats: 'Unlimited', storage: '500 GB', support: 'Dedicated support', analytics: true, customBranding: true, onboarding: true }
  }
];