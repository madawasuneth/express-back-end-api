import { Request, Response } from "express";
import {
  authenticateUser,
  verifyRefreshToken,
  getUserFromToken,
} from "@services/authService";
import logger from "@utils/logger";
import { success, fail } from "@utils/response";
import {
  COOKIE_TOKEN_MAX_AGE,
  COOKIE_REFRESH_TOKEN_MAX_AGE,
} from "@config/cookie";

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                     refreshToken:
 *                       type: string
 *                     user:
 *                       $ref: '#/components/schemas/User'
 *       401:
 *         description: Invalid email or password
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await authenticateUser(email, password);
    if (!result) {
      return res.status(401).json(fail("Invalid email or password"));
    }
    // Detect client type (web or mobile) via custom header or user-agent
    const isWeb = req.headers["x-client-type"] === "web";
    if (isWeb) {
      // Set tokens as httpOnly cookies for web
      res.cookie("token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: COOKIE_TOKEN_MAX_AGE,
      });
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: COOKIE_REFRESH_TOKEN_MAX_AGE,
      });
      // Only send user info in body
      return res.json(success({ user: result.user }, "Login successful"));
    } else {
      // For mobile, return tokens in body
      return res.json(success(result, "Login successful"));
    }
  } catch (err) {
    logger.error("Login error:", {
      error: (err as Error).message,
      stack: (err as Error).stack,
    });
    res.status(500).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Refresh access token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: New access token issued
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *       400:
 *         description: Refresh token is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       401:
 *         description: Invalid refresh token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
export const refresh = async (req: Request, res: Response) => {
  try {
    // For web, get refreshToken from cookie; for mobile, from body
    const isWeb = req.headers["x-client-type"] === "web";
    const refreshToken = isWeb
      ? req.cookies?.refreshToken
      : req.body.refreshToken;
    if (!refreshToken) {
      return res.status(400).json(fail("Refresh token is required"));
    }
    // Delegate all logic to service
    const result = await verifyRefreshToken(refreshToken);
    if (!result) {
      return res.status(401).json(fail("Invalid refresh token"));
    }
    if (isWeb) {
      // Set new token as httpOnly cookie for web
      res.cookie("token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: COOKIE_TOKEN_MAX_AGE,
      });
      return res.json(success({}, "Token refreshed"));
    } else {
      // For mobile, return token in body
      return res.json(success(result, "Token refreshed"));
    }
  } catch (err) {
    logger.error("Refresh token error:", {
      error: (err as Error).message,
      stack: (err as Error).stack,
    });
    res.status(500).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get current user info from cookie
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: User info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       401:
 *         description: Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
export const me = async (req: Request, res: Response) => {
  try {
    // User is attached by requireAuth middleware
    const user = (req as any).user;
    res.json(success({ user }, "User info"));
  } catch (err) {
    logger.error("Me endpoint error:", {
      error: (err as Error).message,
      stack: (err as Error).stack,
    });
    res.status(500).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: User logout
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Successfully logged out
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
export const logout = (
  req: Request,
  res: Response
) => {
  res.clearCookie("token");
  res.clearCookie("refreshToken");
  res.json({ error: false, message: "Logged out successfully", data: null });
};
