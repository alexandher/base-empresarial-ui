export type JwtToken = string;

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: JwtToken;
  refreshToken?: JwtToken;
}

export interface AuthSession {
  accessToken: JwtToken;
  refreshToken?: JwtToken;
}

