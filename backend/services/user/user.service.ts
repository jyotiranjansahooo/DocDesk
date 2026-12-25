import User from "../../models/user/user.model.js";

import type {
  RegisterUserInput,
  LoginUserInput,
} from "../../models/user/user.validation.js";

import type {
  IUserPublic,
  IAuthResponse,
} from "../../models/user/user.types.js";

import { hashPassword, comparePassword } from "../../utils/password.js";

import { generateToken, generateRefreshToken } from "../../utils/jwt.js";

const getPublicUser = (user: InstanceType<typeof User>): IUserPublic => {
  return {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    ...(user.avatar !== undefined && {
      avatar: user.avatar,
    }),
    isEmailVerified: user.isEmailVerified,
    isPhoneVerified: user.isPhoneVerified,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

// Register user
export const registerUser = async (
  data: RegisterUserInput,
): Promise<IAuthResponse> => {
  const existingUser = await User.findOne({
    $or: [{ email: data.email }, { phone: data.phone }],
  });

  if (existingUser) {
    if (existingUser.email === data.email) {
      throw new Error("Email is already registered");
    }

    throw new Error("Phone number is already registered");
  }

  // Hash password
  const hashedPassword = await hashPassword(data.password);

  // Create patient account
  const user = await User.create({
    name: data.name,
    email: data.email,
    phone: data.phone,
    password: hashedPassword,
    role: "patient",
  });

  // Generate JWT tokens
  const accessToken = generateToken(user._id.toString(), user.role, "access");

  const refreshToken = generateRefreshToken(user._id.toString(), user.role);

  return {
    user: getPublicUser(user),
    tokens: {
      accessToken,
      refreshToken,
    },
  };
};

// Login user
export const loginUser = async (
  data: LoginUserInput,
): Promise<IAuthResponse> => {
  // Find user and explicitly include password hash
  const user = await User.findOne({
    email: data.email,
  }).select("+password");

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Check account status
  if (!user.isActive) {
    throw new Error("Your account is inactive");
  }

  // Compare entered password with stored hash
  const isPasswordCorrect = await comparePassword(data.password, user.password);

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate JWT tokens
  const accessToken = generateToken(user._id.toString(), user.role, "access");

  const refreshToken = generateRefreshToken(user._id.toString(), user.role);

  return {
    user: getPublicUser(user),
    tokens: {
      accessToken,
      refreshToken,
    },
  };
};
