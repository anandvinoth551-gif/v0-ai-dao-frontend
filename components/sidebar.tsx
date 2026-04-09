"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Home, BarChart3, Vote, User, ChevronLeft, Zap, TrendingUp, Brain } from "lucide-react"
import { cn } from "@/lib/utils"
import { useWallet } from "@/hooks/useWallet"

const navigation = [
  { name: "Overview", href: "/dashboard", icon: Home, badge: null },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3, badge: null },
  { name: "Governance", href: "/governance", icon: Vote, badge: "3" },
  { name: "Profile", href: "/profile", icon: User, badge: null },
  { name: "AI Assistant", href: "/ai", icon: Brain, badge: "New" },
]

const quickStats = [
  { label: "Total Value", value: "$125K", change: "+5.2%", positive: true },
  { label: "Voting Power", value: "1,000", change: "+12", positive: true },
  { label: "Proposals", value: "3", change: "Active", positive: null },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { isConnected } = useWallet()

  return (
    <motion.div
      className={cn(
        "flex flex-col h-full bg-card/50 backdrop-blur-xl border-r border-border/50",
        collapsed ? "w-16" : "w-64",
        className,
      )}
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">Dashboard</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="p-2 hover:bg-accent">
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronLeft className="h-4 w-4" />
          </motion.div>
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />

                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex items-center justify-between flex-1"
                    >
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <Badge variant={item.badge === "New" ? "default" : "secondary"} className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {isActive && (
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-accent rounded-r-full"
                    layoutId="sidebar-indicator"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          )
        })}
      </div>

      {/* Quick Stats */}
      <AnimatePresence>
        {!collapsed && isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-4 border-t border-border/50"
          >
            <Card className="bg-gradient-secondary border-primary/10">
              <CardContent className="p-4 space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Quick Stats
                </h3>
                {quickStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs font-medium">{stat.value}</span>
                      {stat.positive !== null && (
                        <span className={cn("text-xs", stat.positive ? "text-green-500" : "text-red-500")}>
                          {stat.change}
                        </span>
                      )}
                      {stat.positive === null && (
                        <Badge variant="outline" className="text-xs px-1 py-0">
                          {stat.change}
                        </Badge>
                      )}
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="p-4 border-t border-border/50">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center space-x-2 text-xs text-muted-foreground"
            >
              <Zap className="h-4 w-4" />
              <span>Powered by AI</span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <Zap className="h-4 w-4 text-muted-foreground" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
