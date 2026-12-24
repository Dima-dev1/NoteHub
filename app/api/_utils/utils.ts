import { cookies } from 'next/headers';
import { parseSetCookie } from 'cookie';

// Saves the login cookies from the API so that scripts and other websites cannot use them.
export async function saveAuthCookies(setCookie: string | string[]) {
  const cookieStore = await cookies();
  const cookieArray = Array.isArray(setCookie) ? setCookie : [setCookie];

  for (const cookieStr of cookieArray) {
    const parsed = parseSetCookie(cookieStr);

    if (parsed.value) {
      cookieStore.set(parsed.name, parsed.value, {
        path: parsed.path ?? '/',
        maxAge: parsed.maxAge,
        expires: parsed.expires,
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      });
    }
  }
}

export function logErrorResponse(errorObj: unknown): void {
  const green = '\x1b[32m';
  const yellow = '\x1b[33m';
  const reset = '\x1b[0m';

  // Стрілка зелена, текст жовтий
  console.log(`${green}> ${yellow}Error Response Data:${reset}`);
  console.dir(errorObj, { depth: null, colors: true });
}
