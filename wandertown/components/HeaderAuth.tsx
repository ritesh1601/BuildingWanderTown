"use client"

import { useEffect } from "react"
import { signIn, signOut, useSession } from "next-auth/react"

const clientAuthDebug = process.env.NODE_ENV === "development"

export default function HeaderAuth() {
  const { data: session, status } = useSession()

  useEffect(() => {
    if (!clientAuthDebug) return
    console.log("[auth:client] session", {
      status,
      user: session?.user?.email ? { name: session.user.name, email: "[present]" } : null,
    })
  }, [session, status])

  if (status === "loading") {
    return (
      <div className="flex items-center gap-3" aria-busy="true">
        <span className="h-10 w-20 animate-pulse rounded-lg bg-[#EBEBEB]" />
        <span className="h-10 w-28 animate-pulse rounded-lg bg-[#4A3B8C]/30" />
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg bg-[#EBEBEB] px-4 py-2.5 text-sm font-medium text-[#2D2D44] hover:bg-[#e0e0e0]"
          onClick={() => {
            if (clientAuthDebug) console.log("[auth:client] signIn(google) requested")
            void signIn("google", { callbackUrl: "/" }).catch((err) =>
              console.error("[auth:client] signIn failed", err)
            )
          }}
        >
          Login
        </button>
        <button
          type="button"
          className="rounded-lg bg-[#4A3B8C] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#3d2f73]"
          onClick={() => {
            if (clientAuthDebug) console.log("[auth:client] signIn(google) requested (get started)")
            void signIn("google", { callbackUrl: "/" }).catch((err) =>
              console.error("[auth:client] signIn failed", err)
            )
          }}
        >
          Get started
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <p className="max-w-[200px] truncate text-sm font-medium text-[#2D2D44]">
        Welcome {session.user?.name ?? session.user?.email}
      </p>
      <button
        type="button"
        className="rounded-lg bg-[#EBEBEB] px-4 py-2.5 text-sm font-medium text-[#2D2D44] hover:bg-[#e0e0e0]"
        onClick={() => {
          if (clientAuthDebug) console.log("[auth:client] signOut requested")
          void signOut({ callbackUrl: "/" }).catch((err) =>
            console.error("[auth:client] signOut failed", err)
          )
        }}
      >
        Logout
      </button>
    </div>
  )
}
