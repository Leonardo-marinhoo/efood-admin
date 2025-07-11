export interface User {
  id: string;
  email: string;
  name: string;
  logoUrl?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface SubscriptionError {
  message: string;
  redirect_url: string;
  requires_subscription: boolean;
  error_code: string;
}
