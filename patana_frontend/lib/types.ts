export interface AuthTokens {
  access: string;
  refresh: string;
  active_role: string;
  verified_roles: Record<string, string>;
}

export interface User {
  id: string;
  phone_number: string;
  email: string | null;
  preferred_language: "sw" | "en";
  date_joined: string;
  verified_roles: Record<string, string>;
  active_role: string | null;
}

export type Role =
  | "customer"
  | "landlord"
  | "technician"
  | "gigworker"
  | "admin";

export interface ApiErrorResponse {
  error?: string;
  detail?: string;
}