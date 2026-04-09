"use client"

import { motion } from "framer-motion"
import { MainLayout } from "@/components/layout/main-layout"
import { GovernanceList } from "@/components/governance-list"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Vote, Users, TrendingUp, Clock, Brain } from "lucide-react"

const governanceStats = [
  {
    title: "Active Proposals",
    value: "3",
    description: "Currently open for voting",
    icon: Vote,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Total Members",
    value: "1,247",
    description: "Eligible voters",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "Participation Rate",
    value: "78%",
    description: "Average voting participation",
    icon: TrendingUp,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Avg. Voting Time",
    value: "2.3 days",
    description: "Time to reach quorum",
    icon: Clock,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
]

export default function GovernancePage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-bold">Governance</h1>
            <Badge className="bg-gradient-accent text-primary-foreground">
              <Brain className="h-3 w-3 mr-1" />
              AI-Powered
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Participate in decentralized decision making with AI-powered insights and analysis.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {governanceStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-secondary border-primary/20 hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Governance List */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <GovernanceList />
        </motion.div>
      </div>
    </MainLayout>
  )
}
