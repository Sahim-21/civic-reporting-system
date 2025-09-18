"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { type User, type UserRole, type AuthContextType, authenticateUser, registerUser } from "@/lib/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("civic-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      const authenticatedUser = await authenticateUser(email, password)
      if (authenticatedUser) {
        setUser(authenticatedUser)
        localStorage.setItem("civic-user", JSON.stringify(authenticatedUser))
      } else {
        throw new Error("Invalid credentials or account not approved")
      }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("civic-user")
  }

  const register = async (email: string, password: string, name: string, role: UserRole, categories?: string[]) => {
    setLoading(true)
    try {
      const newUser = await registerUser(email, password, name, role, categories)
      if (newUser.status === "approved") {
        setUser(newUser)
        localStorage.setItem("civic-user", JSON.stringify(newUser))
      }
      return newUser
    } finally {
      setLoading(false)
    }
  }

  return <AuthContext.Provider value={{ user, login, logout, register, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
