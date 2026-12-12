export const AUTH_COOKIE_NAME = "user";

export function syncAuthCookie(user: string | null) {
  if (user) {
    document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(user)}; path=/; max-age=31536000; samesite=lax`;
  } else {
    document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0; samesite=lax`;
  }
}
