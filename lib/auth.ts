import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'

const siteOrigin = process.env.BETTER_AUTH_URL || 'https://' + 'palmshoresrp.vercel.app'

export const auth = betterAuth({
  baseURL: siteOrigin,
  trustedOrigins: [siteOrigin],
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
      clientId: process.env.DISCORD_CLIENT_ID || '',
      clientSecret: process.env.DISCORD_CLIENT_SECRET || '',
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
