import { rateLimit } from "express-rate-limit";

const MINUTE_MS = 60 * 1000;

// Counts live in this process's memory: they reset on restart and are not shared between
// instances. Clients are told apart by req.ip, which needs TRUST_PROXY behind a proxy.
const limiter = (options) =>
  rateLimit({
    standardHeaders: true,
    legacyHeaders: false,
    // The CRA dev proxy sends X-Forwarded-For; ignoring it unless TRUST_PROXY is set is intended.
    validate: { xForwardedForHeader: false },
    message: { success: false, message: "Too many attempts; please try again later" },
    ...options,
  });

// Only failed logins count, so normal use is never throttled.
export const loginLimiter = limiter({ windowMs: 15 * MINUTE_MS, limit: 20, skipSuccessfulRequests: true });

export const registerLimiter = limiter({ windowMs: 60 * MINUTE_MS, limit: 20 });

// Per account, so must run after authenticateToken.
export const emailLimiter = limiter({
  windowMs: 60 * MINUTE_MS,
  limit: 5,
  keyGenerator: (req) => String(req.user.id),
});
