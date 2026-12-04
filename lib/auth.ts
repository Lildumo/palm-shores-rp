import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'
import { Pool } from 'pg'

const rawUrl = process.env.BETTER_AUTH_URL || 'https://vercel.app'
const siteOrigin = new URL(rawUrl).origin

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  }),
  baseURL: siteOrigin,
  basePath: '/api/auth',
  trustedOrigins: [siteOrigin],
  secret: process.env.BETTER_AUTH_SECRET || 'YYe2aIMUwkwFuy6ftnVPVecjWTW11G2MRERBZ0409iU=',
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
