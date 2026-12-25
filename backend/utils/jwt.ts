import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import type { UserRole } from "../models/user/user.model.js";

interface AuthTokenPayload extends JwtPayload {
  userId: string;
  role: UserRole;
  tokenType: "access" | "refresh";
}

const getAccessSecret = (): string => {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is missing");
  }

  return secret;
};

const getRefreshSecret = (): string => {
  const secret = process.env.JWT_REFRESH_SECRET;

  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is missing");
  }

  return secret;
};

type TokenType = "access" | "refresh";

export const generateToken = (
  userId: string,
  role: UserRole,
  tokenType: TokenType,
): string => {
  const payload = {
    userId,
    role,
    tokenType,
  };

  const secret =
    tokenType === "access"
      ? getAccessSecret()
      : getRefreshSecret();

  const expiresIn = tokenType === "access" ? "15m" : "7d";

  return jwt.sign(payload, secret, { expiresIn });
};

export const generateRefreshToken = (
  userId: string,
  role: UserRole,
): string => {
  return generateToken(userId, role, "refresh");
};

//verifyAccessToken
export const verifyAccessToken = (token: string): AuthTokenPayload => {
  const decoded = jwt.verify(token, getAccessSecret());

  if (
    typeof decoded === "string" ||
    decoded.tokenType !== "access" ||
    typeof decoded.userId !== "string" ||
    !["patient", "doctor", "admin"].includes(decoded.role as string)
  ) {
    throw new Error("Invalid access token");
  }

  return decoded as AuthTokenPayload;
};

//verifyRefreshToken
export const verifyRefreshToken = (token: string): AuthTokenPayload => {
  const decoded = jwt.verify(token, getRefreshSecret());

  if (
    typeof decoded === "string" ||
    decoded.tokenType !== "refresh" ||
    typeof decoded.userId !== "string" ||
    !["patient", "doctor", "admin"].includes(decoded.role as string)
  ) {
    throw new Error("Invalid refresh token");
  }

  return decoded as AuthTokenPayload;
};
