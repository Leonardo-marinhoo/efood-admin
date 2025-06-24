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
};
