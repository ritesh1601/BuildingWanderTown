import NextAuth, { type NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const authDebug =
  process.env.NODE_ENV === "development" || process.env.NEXTAUTH_DEBUG === "true"

function authLog(scope: string, message: string, data?: Record<string, unknown>) {
  if (!authDebug) return
  const payload = data !== undefined ? { ...data } : {}
  console.log(`[next-auth:${scope}] ${message}`, Object.keys(payload).length ? payload : "")
}

const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: authDebug,
  logger: authDebug
    ? {
        error(code, meta) {
          console.error(`[next-auth:logger:error] ${code}`, meta)
        },
        warn(code) {
          console.warn(`[next-auth:logger:warn] ${code}`)
        },
        debug(code, meta) {
          console.debug(`[next-auth:logger:debug] ${code}`, meta ?? "")
        },
      }
    : undefined,
  events: {
    signIn({ user, account, isNewUser }) {
      authLog("event", "signIn", {
        provider: account?.provider,
        userId: user?.id,
        email: user?.email ? "[redacted]" : undefined,
        isNewUser,
      })
    },
    signOut(message) {
      authLog("event", "signOut", {
        hadToken: Boolean(message.token),
        hadSession: Boolean(message.session),
      })
    },
  },
  callbacks: {
    async jwt({ token, account, user }) {
      if (account && user) {
        authLog("callback", "jwt(initial)", {
          provider: account.provider,
          tokenKeys: Object.keys(token),
        })
      }
      return token
    },
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }