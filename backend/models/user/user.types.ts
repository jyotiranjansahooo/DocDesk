
export type UserRole = "patient" | "doctor" | "admin";

export interface IUserPublic {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Authentication tokens
export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Authentication response
export interface IAuthResponse {
  user: IUserPublic;
  tokens: IAuthTokens;
}
