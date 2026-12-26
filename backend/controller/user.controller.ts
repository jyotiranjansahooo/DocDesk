import type { Request, Response, NextFunction } from "express";

import { registerUser, loginUser } from "../services/user/user.service.js";

import type {
  RegisterUserInput,
  LoginUserInput,
} from "../models/user/user.validation.js";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/api/v1/users/refresh",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (
  req: Request<{}, {}, RegisterUserInput>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await registerUser(req.body);

    res.cookie(
      "refreshToken",
      result.tokens.refreshToken,
      refreshCookieOptions,
    );

    res.status(201).json({
      sucess: true,
      message: "User registered successfully",
      data: { user: result.user, accessToken: result.tokens.accessToken },
    });
  } catch (error) {
    next(error);
  }
};

//Login user
export const login = async (
  req: Request<{}, {}, LoginUserInput>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await loginUser(req.body);

    res.cookie(
      "refreshToken",
      result.tokens.refreshToken,
      refreshCookieOptions,
    );

    res.status(200).json({
      sucess: true,
      message: "User logged in successfully",
      data: { user: result.user, accessToken: result.tokens.accessToken },
    });
  } catch (error) {
    next(error);
  }
};
