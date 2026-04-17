import jwt from "jsonwebtoken";
import User from "./user.model.js";
import { AppError } from "../../middleware/errorHandler.js";
import redis from "../../config/redis.js";

function generateTokens(userId: string) {
  const accessToken = jwt.sign(
    { userId },
    process.env.ACCESS_TOKEN_SECRET as string,
    { expiresIn: "15m" },
  );

  const refreshToken = jwt.sign(
    { userId },
    process.env.REFRESH_TOKEN_SECRET as string,
    { expiresIn: "7d" },
  );

  return { accessToken, refreshToken };
}

export async function register(email: string, password: string, name: string) {
  // 1. 檢查 email 有沒有被註冊過
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError(409, "Email already registered");
  }

  // 2. 建立使用者（密碼會被 pre save hook 自動 hash）
  const user = await User.create({ email, password, name });

  // 3. 產生 token pair
  const tokens = generateTokens(user.id);

  // 4. 把 refresh token 存到 Redis，7 天過期
  await redis.set(
    `refresh:${user.id}`,
    tokens.refreshToken,
    "EX",
    7 * 24 * 60 * 60,
  );

  // 5. 回傳
  return {
    ...tokens,
    user: { id: user.id, email: user.email, name: user.name },
  };
}

export async function login(email: string, password: string) {
  // 1. 找使用者
  const user = await User.findOne({ email });
  if (!user) {
    throw new AppError(401, "Invalid email or password");
  }

  // 2. 比對密碼
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError(401, "Invalid email or password");
  }

  // 3. 產生 token pair
  const tokens = generateTokens(user.id);

  // 4. 把 refresh token 存到 Redis，7 天過期
  await redis.set(
    `refresh:${user.id}`,
    tokens.refreshToken,
    "EX",
    7 * 24 * 60 * 60,
  );

  // 5. 回傳
  return {
    ...tokens,
    user: { id: user.id, email: user.email, name: user.name },
  };
}

export async function logout(userId: string) {
  await redis.del(`refresh:${userId}`);
}

export async function refresh(refreshToken: string) {
  // 1. 驗證 token 本身合不合法
  let decoded: { userId: string };
  try {
    decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET as string,
    ) as { userId: string };
  } catch {
    throw new AppError(401, "Invalid or expired refresh token");
  }

  // 2. 跟 Redis 存的比對
  const storedToken = await redis.get(`refresh:${decoded.userId}`);
  if (!storedToken || storedToken !== refreshToken) {
    throw new AppError(401, "Refresh token has been revoked");
  }

  // 3. 產生新的 token pair，更新 Redis
  const tokens = generateTokens(decoded.userId);
  await redis.set(
    `refresh:${decoded.userId}`,
    tokens.refreshToken,
    "EX",
    7 * 24 * 60 * 60,
  );

  return tokens;
}
