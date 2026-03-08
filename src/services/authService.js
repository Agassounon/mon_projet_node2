import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import {
  findUserByEmail,
  createUser,
  findUserById
} from "../repositories/userRepository.js";
import {
  createRefreshToken,
  findRefreshToken,
  deleteRefreshToken
} from "../repositories/tokenRepository.js";

export const register = async (email, password) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) throw new Error("Email déjà utilisé");

  const hashedPassword = await bcrypt.hash(password, 10);

  return createUser({
    email,
    password: hashedPassword
  });
};

export const login = async (email, password) => {
  const user = await findUserByEmail(email);
  if (!user) throw new Error("Utilisateur introuvable");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Mot de passe incorrect");

  const accessToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = uuidv4();

  await createRefreshToken({
    token: refreshToken,
    userId: user.id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  return { accessToken, refreshToken };
};

export const refresh = async (token) => {
  const storedToken = await findRefreshToken(token);
  if (!storedToken) throw new Error("Refresh token invalide");

  const user = await findUserById(storedToken.userId);

  const newAccessToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  return newAccessToken;
};

export const logout = async (token) => {
  await deleteRefreshToken(token);
};