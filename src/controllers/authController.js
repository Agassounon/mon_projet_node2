import * as authService from "../services/authService.js";

export const register = async (req, res) => {
  try {
    const user = await authService.register(
      req.body.email,
      req.body.password
    );
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const tokens = await authService.login(
      req.body.email,
      req.body.password
    );
    res.json(tokens);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const refresh = async (req, res) => {
  try {
    const accessToken = await authService.refresh(req.body.refreshToken);
    res.json({ accessToken });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const logout = async (req, res) => {
  await authService.logout(req.body.refreshToken);
  res.json({ message: "Déconnecté" });
};