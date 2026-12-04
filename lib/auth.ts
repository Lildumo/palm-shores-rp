import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || 'https://vercel.app',
  secret: process.env.BETTER_AUTH_SECRET || 'fallback-secret-change-in-vercel-env-123456',
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24 * 7,
      strategy: 'jwe',
    },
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
