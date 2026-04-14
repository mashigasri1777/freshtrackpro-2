import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'store-inventory-secret-key-2024-secure'
);

export interface UserPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export const DEMO_USERS = [
  {
    id: '1',
    name: 'Store Manager',
    email: 'manager@store.com',
    password: 'Admin@2024',
    role: 'manager',
  },
  {
    id: '2',
    name: 'Staff Member',
    email: 'staff@store.com',
    password: 'Staff@2024',
    role: 'staff',
  },
];

export async function signToken(payload: UserPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<UserPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as UserPayload;
  } catch {
    return null;
  }
}

export async function validateCredentials(
  email: string,
  password: string
): Promise<typeof DEMO_USERS[0] | null> {
  const user = DEMO_USERS.find((u) => u.email === email && u.password === password);
  return user || null;
}
