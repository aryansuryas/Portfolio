function resolveSiteUrl(): URL | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return new URL(explicit);

  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return new URL(vercelUrl.startsWith('http') ? vercelUrl : `https://${vercelUrl}`);
  }

  if (process.env.NODE_ENV === 'development') {
    return new URL('http://localhost:4028');
  }

  return undefined;
}

export const SITE_URL = resolveSiteUrl();
