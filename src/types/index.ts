export type CreateTenantType = {
    name: string;
    domain: string;
    owner_name: string;
    owner_email: string;
    owner_password: string;
    logo?: File;
    banner?: File;
  }