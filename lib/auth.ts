import crypto from 'crypto';

export type AuthRole = 'Super Administrator' | 'Demo Preview';

export interface AuthUser {
  email: string;
  name: string;
  role: AuthRole;
}

export function isSuperAdmin(user: AuthUser | null | undefined): user is AuthUser {
  return Boolean(user && user.role === 'Super Administrator');
}

interface ClaimedAdminRecord {
  email: string;
  name: string;
  salt: string;
  hashHex: string;
  claimedAt: number;
}

interface SessionPayload {
  jti: string;
  sub: string;
  name: string;
  role: AuthRole;
  iat: number;
  exp: number;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

interface AuthMemoryStore {
  signingSecret: Buffer;
  claimedAdmin: ClaimedAdminRecord | null;
  revokedTokens: Map<string, number>;
  loginAttempts: Map<string, RateLimitBucket>;
}

const globalForAuth = globalThis as unknown as { __twdAuthStore?: AuthMemoryStore };

function getStore(): AuthMemoryStore {
  if (!globalForAuth.__twdAuthStore) {
    const envSecret = process.env.SESSION_SECRET?.trim();
    const signingSecret = envSecret
      ? crypto.createHash('sha256').update(envSecret).digest()
      : crypto.randomBytes(32);

    globalForAuth.__twdAuthStore = {
      signingSecret,
      claimedAdmin: null,
      revokedTokens: new Map<string, number>(),
      loginAttempts: new Map<string, RateLimitBucket>(),
    };
  }
  return globalForAuth.__twdAuthStore;
}

const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const MAX_LOGIN_ATTEMPTS = 10;
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function getEnvPasscode(): string | null {
  const val = process.env.ADMIN_PASSCODE?.trim();
  return val && val.length > 0 ? val : null;
}

function getEnvAdminEmail(): string {
  const val = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return val && val.includes('@') ? val : 'admin@the-wire-desk.com';
}

export function timingSafeEqualString(a: string, b: string): boolean {
  const aHash = crypto.createHash('sha256').update(a).digest();
  const bHash = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

function hashPasswordScrypt(password: string, saltHex: string): string {
  return crypto.scryptSync(password, saltHex, 64).toString('hex');
}

export function getAuthStatus() {
  const store = getStore();
  const envConfigured = Boolean(getEnvPasscode());
  const isClaimed = Boolean(store.claimedAdmin);

  return {
    mode: envConfigured || isClaimed ? ('login' as const) : ('setup' as const),
    envConfigured,
    emailHint: envConfigured
      ? getEnvAdminEmail()
      : store.claimedAdmin
      ? store.claimedAdmin.email
      : null,
  };
}

export function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec?: number } {
  const store = getStore();
  const now = Date.now();
  const bucket = store.loginAttempts.get(clientKey);
  if (!bucket || now > bucket.resetAt) {
    return { allowed: true };
  }
  if (bucket.count >= MAX_LOGIN_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

export function recordFailedAttempt(clientKey: string): void {
  const store = getStore();
  const now = Date.now();
  const bucket = store.loginAttempts.get(clientKey);
  if (!bucket || now > bucket.resetAt) {
    store.loginAttempts.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    bucket.count += 1;
  }
}

export function clearRateLimit(clientKey: string): void {
  getStore().loginAttempts.delete(clientKey);
}

export function claimInitialAdmin(
  emailInput: string,
  password: string,
  nameInput?: string
): { ok: true; token: string; user: AuthUser } | { ok: false; status: number; error: string } {
  const store = getStore();

  // Lock permanently once ADMIN_PASSCODE is configured or first admin is already claimed
  if (getEnvPasscode() || store.claimedAdmin) {
    return {
      ok: false,
      status: 403,
      error: 'Admin account is already configured. Please sign in.',
    };
  }

  const email = emailInput.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, status: 400, error: 'Please enter a valid email address.' };
  }

  if (password.length < 8 || password.length > 128) {
    return {
      ok: false,
      status: 400,
      error: 'Password must be between 8 and 128 characters.',
    };
  }

  const name = (nameInput?.trim() || 'Admin').slice(0, 60);
  const salt = crypto.randomBytes(16).toString('hex');
  const hashHex = hashPasswordScrypt(password, salt);

  store.claimedAdmin = {
    email,
    name,
    salt,
    hashHex,
    claimedAt: Date.now(),
  };

  const user: AuthUser = { email, name, role: 'Super Administrator' };
  const token = issueSessionToken(user);
  return { ok: true, token, user };
}

export function verifyCredentials(
  emailInput: string,
  password: string
): { ok: true; token: string; user: AuthUser } | { ok: false; status: number; error: string } {
  const store = getStore();
  const email = emailInput.trim().toLowerCase();
  const envPasscode = getEnvPasscode();

  // Configured ADMIN_PASSCODE in process.env always overrides any claimed fallback
  if (envPasscode) {
    const expectedEmail = getEnvAdminEmail();
    const emailMatches = timingSafeEqualString(email, expectedEmail);
    const passMatches = timingSafeEqualString(password, envPasscode);
    if (!emailMatches || !passMatches) {
      return { ok: false, status: 401, error: 'Invalid email or password.' };
    }
    const user: AuthUser = {
      email: expectedEmail,
      name: 'Admin',
      role: 'Super Administrator',
    };
    return { ok: true, token: issueSessionToken(user), user };
  }

  if (!store.claimedAdmin) {
    return {
      ok: false,
      status: 409,
      error: 'Admin setup required before signing in.',
    };
  }

  const derived = hashPasswordScrypt(password, store.claimedAdmin.salt);
  const emailMatches = timingSafeEqualString(email, store.claimedAdmin.email);
  const hashMatches = crypto.timingSafeEqual(
    Buffer.from(derived, 'hex'),
    Buffer.from(store.claimedAdmin.hashHex, 'hex')
  );

  if (!emailMatches || !hashMatches) {
    return { ok: false, status: 401, error: 'Invalid email or password.' };
  }

  const user: AuthUser = {
    email: store.claimedAdmin.email,
    name: store.claimedAdmin.name,
    role: 'Super Administrator',
  };
  return { ok: true, token: issueSessionToken(user), user };
}

const DEMO_TTL_SECONDS = 2 * 60 * 60; // 2 hours

export function issueSessionToken(user: AuthUser, ttlSeconds = SESSION_TTL_SECONDS): string {
  const store = getStore();
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    jti: crypto.randomBytes(16).toString('hex'),
    sub: user.email,
    name: user.name,
    role: user.role,
    iat: nowSec,
    exp: nowSec + ttlSeconds,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', store.signingSecret)
    .update(encodedPayload)
    .digest('base64url');

  return `${encodedPayload}.${signature}`;
}

export function issueDemoSession(): { token: string; user: AuthUser } {
  const user: AuthUser = {
    email: 'demo@the-wire-desk.com',
    name: 'Demo Editor',
    role: 'Demo Preview',
  };
  return { token: issueSessionToken(user, DEMO_TTL_SECONDS), user };
}

function pruneRevokedTokens(): void {
  const store = getStore();
  const nowSec = Math.floor(Date.now() / 1000);
  store.revokedTokens.forEach((exp, jti) => {
    if (exp < nowSec) store.revokedTokens.delete(jti);
  });
}

export function verifySessionToken(token: string | null | undefined): AuthUser | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const store = getStore();
  const expectedSig = crypto
    .createHmac('sha256', store.signingSecret)
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as SessionPayload;

    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload.exp || payload.exp < nowSec || !payload.jti || !payload.sub) {
      return null;
    }

    if (store.revokedTokens.has(payload.jti)) {
      return null;
    }

    if (payload.role !== 'Super Administrator' && payload.role !== 'Demo Preview') {
      return null;
    }

    return {
      email: payload.sub,
      name: payload.name || 'Admin',
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export function revokeSessionToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const user = verifySessionToken(token);
  if (!user) return false;

  try {
    const payload = JSON.parse(
      Buffer.from(parts[0], 'base64url').toString('utf8')
    ) as SessionPayload;
    pruneRevokedTokens();
    getStore().revokedTokens.set(payload.jti, payload.exp);
    return true;
  } catch {
    return false;
  }
}

export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader) return null;
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+)$/);
  return match ? match[1] : null;
}
