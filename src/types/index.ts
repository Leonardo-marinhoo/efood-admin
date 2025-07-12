export type CreateTenantType = {
  name: string;
  domain: string;
  owner_name: string;
  owner_email: string;
  owner_password: string;
  logo?: File;
  banner?: File;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  // Subscription fields
  subscription_type: 'free' | 'paid';
  subscription_status: 'trial' | 'active';
  subscription_starts_at: string;
  subscription_trial_ends_at?: string;
  subscription_ends_at?: string;
};
