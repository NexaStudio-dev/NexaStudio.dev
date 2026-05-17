import { cookies } from "next/headers";
import { createHmac, randomBytes, pbkdf2Sync, timingSafeEqual } from "crypto";
import { promises as fs } from "fs";
import path from "path";

export type UserRole = "user" | "staff" | "admin";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
};

type StoredUser = AuthUser & {
  passwordHash: string;
  salt: string;
};

const dataDir = path.join(process.cwd(), "data");
const usersFile = path.join(dataDir, "nexo-users.json");
const sessionCookie = "nexo_session";

async function readUsers(): Promise<StoredUser[]> {
  try {
    return JSON.parse(await fs.readFile(usersFile, "utf8")) as StoredUser[];
  } catch {
    return [];
  }
}

async function writeUsers(users: StoredUser[]) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), "utf8");
}

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  const passwordHash = pbkdf2Sync(password, salt, 120000, 64, "sha512").toString("hex");
  return { salt, passwordHash };
}

function verifyPassword(password: string, user: StoredUser) {
  const incoming = Buffer.from(hashPassword(password, user.salt).passwordHash, "hex");
  const stored = Buffer.from(user.passwordHash, "hex");
  return incoming.length === stored.length && timingSafeEqual(incoming, stored);
}

function publicUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };
}

function roleForEmail(email: string): UserRole {
  if (email === "staff@nexastudio.dev") return "staff";
  return "user";
}

export async function createUser(name: string, email: string, password: string, role?: UserRole) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = await readUsers();
  const existing = users.find((user) => user.email === normalizedEmail);

  if (existing) {
    return publicUser(existing);
  }

  const hashed = hashPassword(password);
  const user: StoredUser = {
    id: `user-${Date.now().toString(36)}`,
    name: name.trim() || normalizedEmail.split("@")[0],
    email: normalizedEmail,
    role: role ?? roleForEmail(normalizedEmail),
    createdAt: new Date().toISOString(),
    ...hashed
  };

  await writeUsers([user, ...users]);
  return publicUser(user);
}

export async function loginUser(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = await readUsers();
  const user = users.find((item) => item.email === normalizedEmail);

  if (!user || !verifyPassword(password, user)) {
    return null;
  }

  return publicUser(user);
}

function authSecret() {
  return process.env.AUTH_SECRET || "dev-only-change-this-secret";
}

function sign(payload: string) {
  return createHmac("sha256", authSecret()).update(payload).digest("base64url");
}

export async function setSession(user: AuthUser) {
  const cookieStore = await cookies();
  const payload = Buffer.from(JSON.stringify({ id: user.id })).toString("base64url");
  cookieStore.set(sessionCookie, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookie);
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(sessionCookie)?.value;
  if (!raw) return null;

  try {
    const [payload, signature] = raw.split(".");
    if (!payload || !signature || sign(payload) !== signature) return null;

    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { id?: string };
    const users = await readUsers();
    const user = users.find((item) => item.id === session.id);
    return user ? publicUser(user) : null;
  } catch {
    return null;
  }
}
