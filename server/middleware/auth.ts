import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { TokenPayload, UserRole } from "@shared/auth";

interface AuthenticatedRequest extends Request {
  user?: any;
  userId?: string;
  userRole?: UserRole;
}

const JWT_SECRET = process.env.JWT_SECRET || "xnema-secret-key-2024";

export const authenticateToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Token de acesso requerido" });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

    // Trust JWT and attach minimal user context (DB lookups handled elsewhere)
    req.user = { id: decoded.userId, email: decoded.email, role: decoded.role };
    req.userId = decoded.userId;
    req.userRole = decoded.role;

    next();
  } catch (error) {
    return res.status(403).json({ message: "Token inválido" });
  }
};

export const requireRole = (roles: UserRole | UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.userRole) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!allowedRoles.includes(req.userRole)) {
      return res.status(403).json({ message: "Permissão insuficiente" });
    }

    next();
  };
};

export const requireAdmin = requireRole("admin");
export const requireSubscriber = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    // Always allow admins
    if (req.userRole === "admin") return next();

    const email = req.user?.email || "";
    const role = String(req.userRole || "").toLowerCase();

    if (!email) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    // Try Supabase to validate payment status
    let isPaid = false;
    let isCreator = role === "creator";
    try {
      const { getSupabaseAdmin } = require("../utils/supabaseClient");
      const sb = getSupabaseAdmin();
      const { data: userRow } = await sb
        .from("users")
        .select("id, role, is_premium, subscription_status, subscription_end")
        .ilike("email", email.trim())
        .maybeSingle();

      const subEnd = userRow?.subscription_end
        ? new Date(userRow.subscription_end)
        : null;
      const notExpired = !subEnd || subEnd.getTime() > Date.now();
      isPaid =
        Boolean(userRow?.is_premium) &&
        String(userRow?.subscription_status || "").toLowerCase() === "active" &&
        notExpired;
      if (!isCreator) {
        const dbRole = String(userRow?.role || "").toLowerCase();
        isCreator = dbRole.includes("creator");
      }
    } catch (e) {
      // Supabase unavailable - fallback to local user store
      try {
        const LocalUser = require("../models/User").default;
        const local = await LocalUser.findOne({
          email: email.toLowerCase().trim(),
        });
        const sub = String(
          local?.subscriptionStatus || local?.subscription_status || "",
        ).toLowerCase();
        isPaid =
          Boolean(local?.isPremium) && (sub === "active" || sub === "ativo");
        isCreator = isCreator || String(local?.role || "").includes("creator");
      } catch {}
    }

    // Allow paid subscribers immediately
    if (role === "subscriber" && isPaid) return next();

    // For creators: allow if paid OR grace period elapsed (>= 3 months)
    if (isCreator) {
      if (isPaid) return next();
      try {
        const LocalUser = require("../models/User").default;
        const local = await LocalUser.findOne({
          email: email.toLowerCase().trim(),
        });
        const graceEnd = local?.creatorProfile?.graceEndDate
          ? new Date(local.creatorProfile.graceEndDate)
          : null;
        if (graceEnd && Date.now() >= graceEnd.getTime()) {
          return next();
        }
      } catch {}
      return res
        .status(403)
        .json({
          message:
            "Acesso restrito. Criador sem pagamento e ainda no período de carência.",
        });
    }

    // Default deny for non-subscribers
    return res
      .status(403)
      .json({
        message: "Assinatura ativa necessária para acessar este conteúdo.",
      });
  } catch (error) {
    return res.status(403).json({ message: "Falha na verificação de acesso" });
  }
};
export const requireCreator = requireRole("creator");
export const requireSubscriberOrCreator = requireRole([
  "subscriber",
  "creator",
]);

export const generateToken = (
  userId: string,
  email: string,
  role: UserRole,
): string => {
  const payload: TokenPayload = {
    userId,
    email,
    role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 hours
  };

  return jwt.sign(payload, JWT_SECRET);
};

// Generate token specifically for email confirmation links (24h expiry)
export const generateEmailConfirmationToken = (
  userId: string,
  email: string,
  role: UserRole,
): string => {
  const payload: TokenPayload = {
    userId,
    email,
    role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 hours for email confirmation
  };

  return jwt.sign(payload, JWT_SECRET);
};

export type { AuthenticatedRequest };
