import { cookies } from 'next/headers';

const COOKIE = 'jisan_admin_session';
const value = 'authenticated';

export async function isAdmin() {
  const c = await cookies();
  return c.get(COOKIE)?.value === value;
}
export async function setAdmin() {
  const c = await cookies();
  c.set(COOKIE, value, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 12 });
}
export async function clearAdmin() {
  const c = await cookies();
  c.delete(COOKIE);
}
