import { env } from '@/lib/env';

export type Session = {
  id: string;
  username: string;
  avatar: string | null;
  expiresAt: number;
};

export function parseTokenFragment(
  fragment: string,
): { accessToken: string; expiresIn: number } | null {
  if (!fragment) return null;
  const cleaned = fragment.startsWith('#') ? fragment.slice(1) : fragment;
  const params = new URLSearchParams(cleaned);
  const accessToken = params.get('access_token');
  const expiresIn = params.get('expires_in');
  if (!accessToken || !expiresIn) return null;
  return { accessToken, expiresIn: Number(expiresIn) };
}

export function isAdminId(id: string): boolean {
  return id === env.adminDiscordId;
}

export function getAvatarUrl(userId: string, avatarHash: string | null, size = 128): string {
  if (!avatarHash) return `https://cdn.discordapp.com/embed/avatars/0.png`;
  const ext = avatarHash.startsWith('a_') ? 'gif' : 'webp';
  return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.${ext}?size=${size}`;
}
