// The address of this app. On Vercel it is known automatically,
// NEXT_PUBLIC_API_URL is only needed to set a different one.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");
