'use client'
//import { AuthProvider } from "@/app/context/AuthProvider";


import { SessionProvider } from "next-auth/react"
export default function AuthProvider({
  children,
}:{children:React.ReactNode}) {
  return (
    <SessionProvider>
     {children}
    </SessionProvider>
  )
}