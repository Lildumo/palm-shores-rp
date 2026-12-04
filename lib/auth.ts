import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || 'https://vercel.app',
  trustedOrigins: ['https://vercel.app'],
  secret: process.env.BETTER_AUTH_SECRET || 'YYe2aIMUwkwFuy6ftnVPVecjWTW11G2MRERBZ0409iU=',
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24 * 7,
      strategy: 'jwe',
      refreshCache: true,
    },
  },
  account: {
    storeStateStrategy: 'cookie',
    storeAccountCookie: true,
  },
  socialProviders: {
    discord: {
      clientId: process.env.DISCORD_CLIENT_ID || '1578431459583197316',
      clientSecret: process.env.DISCORD_CLIENT_SECRET || 'dLkgxuKpMK_svGX2v3SyfvFa6CcWqy-6',
    },
  },
  plugins: [nextCookies()],
})

export async function getSession(headers: Headers) {
  try {
    return await auth.api.getSession({ headers })
  } catch (err) {
    console.error('getSession error:', err)
    return null
  }
}
