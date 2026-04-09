"use client"

import { motion } from "framer-motion"
import { MainLayout } from "@/components/layout/main-layout"
import { DashboardCharts } from "@/components/dashboard-charts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useWallet } from "@/hooks/useWallet"
import { Brain, TrendingUp, Users, Vote, Plus, ExternalLink, Sparkles, Zap, Shield } from "lucide-react"
import Link from "next/link"

const recentActivity = [
  {
    id: 1,
    type: "vote",
    title: "Voted on Treasury Allocation Proposal",
    description: "Supported increasing AI development funding",
    time: "2 hours ago",
    status: "completed",
    icon: Vote,
    color: "from-green-500 to-emerald-600",
  },
  {
    id: 2,
    type: "proposal",
    title: "New Governance Proposal Created",
    description: "Implement quadratic voting mechanism",
    time: "1 day ago",
    status: "active",
    icon: Plus,
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: 3,
    type: "ai",
    title: "AI Analysis Generated",
    description: "Risk assessment for DeFi integration proposal",
    time: "2 days ago",
    status: "completed",
    icon: Brain,
    color: "from-purple-500 to-pink-600",
  },
]

const quickActions = [
  {
    title: "Create Proposal",
    description: "Submit a new governance proposal",
    icon: Plus,
    href: "/governance/create",
    color: "from-blue-500 to-purple-600",
  },
  {
    title: "Browse Proposals",
    description: "View and vote on active proposals",
    icon: Vote,
    href: "/governance",
    color: "from-green-500 to-blue-600",
  },
  {
    title: "AI Insights",
    description: "Get AI explanations and analysis",
    icon: Brain,
    href: "/ai",
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "View Profile",
    description: "Manage your DAO participation",
    icon: Users,
    href: "/profile",
    color: "from-orange-500 to-red-600",
  },
]

export default function DashboardPage() {
  const { isConnected } = useWallet()

  if (!isConnected) {
    return (
      <MainLayout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center min-h-[60vh]"
        >
          <Card className="max-w-md mx-auto text-center glass-card border-primary/30 shadow-2xl">
            <CardHeader className="space-y-4">
              <motion.div
                className="w-16 h-16 mx-auto bg-gradient-ai rounded-2xl flex items-center justify-center shadow-lg"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(96, 165, 250, 0.3)",
                    "0 0 30px rgba(147, 51, 234, 0.4)",
                    "0 0 20px rgba(96, 165, 250, 0.3)",
                  ],
                }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <Brain className="h-8 w-8 text-white animate-pulse" />
              </motion.div>
              <CardTitle className="flex items-center justify-center text-xl">
                <Sparkles className="h-5 w-5 mr-2 text-primary animate-pulse" />
                Connect Your Wallet
              </CardTitle>
              <CardDescription className="text-base">
                Connect your wallet to access the AI-powered DAO dashboard and start participating in governance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-2">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground">Secure</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 p-2">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground">AI-Powered</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-r from-green-500 to-blue-600 p-2">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs text-muted-foreground">Fast</p>
                </div>
              </div>
              <Link href="/auth">
                <Button
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-lg"
                  size="lg"
                >
                  <Brain className="mr-2 h-4 w-4" />
                  Get Started
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex items-center space-x-3">
            <motion.div
              className="w-12 h-12 bg-gradient-ai rounded-xl flex items-center justify-center shadow-lg"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                scale: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
              }}
            >
              <Brain className="h-6 w-6 text-white" />
            </motion.div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Neural Dashboard
              </h1>
              <p className="text-muted-foreground">
                AI-powered insights into your DAO participation and governance impact.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
              Connected
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 border-blue-500/30">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Active
            </Badge>
            <Badge className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30">
              <Zap className="w-3 h-3 mr-1" />
              Real-time
            </Badge>
          </div>
        </motion.div>

        {/* Charts Section */}
        <DashboardCharts />

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="glass-card border-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-primary animate-pulse" />
                  Quick Actions
                </CardTitle>
                <CardDescription>AI-recommended tasks and navigation shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon
                    return (
                      <motion.div
                        key={action.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link href={action.href}>
                          <Card className="h-full glass-card border-primary/20 hover:border-primary/40 transition-all duration-300 group cursor-pointer hover-lift ai-glow">
                            <CardContent className="p-4">
                              <div className="flex items-start space-x-3">
                                <motion.div
                                  className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} p-3 shadow-lg`}
                                  whileHover={{ scale: 1.1, rotate: 5 }}
                                  transition={{ type: "spring", stiffness: 300 }}
                                >
                                  <Icon className="h-6 w-6 text-white" />
                                </motion.div>
                                <div className="flex-1">
                                  <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                                    {action.title}
                                  </h3>
                                  <p className="text-xs text-muted-foreground leading-relaxed">{action.description}</p>
                                </div>
                                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <Card className="glass-card border-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-primary animate-pulse" />
                  Neural Activity
                </CardTitle>
                <CardDescription>Your latest AI-tracked interactions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon
                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="group"
                    >
                      <Card className="p-3 glass-card border-primary/10 hover:border-primary/30 transition-all duration-300 hover-lift">
                        <div className="flex items-start space-x-3">
                          <motion.div
                            className={`w-8 h-8 rounded-lg bg-gradient-to-r ${activity.color} p-1.5 shadow-md flex-shrink-0`}
                            whileHover={{ scale: 1.1 }}
                          >
                            <Icon className="h-5 w-5 text-white" />
                          </motion.div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                              {activity.title}
                            </p>
                            <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{activity.description}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">{activity.time}</span>
                              <Badge
                                variant={activity.status === "completed" ? "secondary" : "default"}
                                className={`text-xs ${
                                  activity.status === "completed"
                                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                                    : "bg-blue-500/20 text-blue-400 border-blue-500/30 animate-pulse"
                                }`}
                              >
                                {activity.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  )
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  )
}
