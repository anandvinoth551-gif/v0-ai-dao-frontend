"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { NavBar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { cn } from "@/lib/utils"

interface MainLayoutProps {
  children: ReactNode
  className?: string
  showSidebar?: boolean
}

export function MainLayout({ children, className, showSidebar = true }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <div className="flex h-[calc(100vh-4rem)]">
        {showSidebar && (
          <motion.div
            initial={{ x: -256, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <Sidebar />
          </motion.div>
        )}

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn("flex-1 overflow-auto", className)}
        >
          <div className="container mx-auto p-6 max-w-7xl">{children}</div>
        </motion.main>
      </div>
    </div>
  )
}
