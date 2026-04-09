"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  User,
  Wallet,
  Vote,
  TrendingUp,
  Calendar,
  Award,
  Activity,
  Copy,
  ExternalLink,
  CheckCircle,
  XCircle,
  Clock,
  Brain,
  Users,
  Target,
} from "lucide-react"
import { useWallet } from "@/hooks/useWallet"
import { cn } from "@/lib/utils"

const profileStats = [
  {
    title: "Voting Power",
    value: "1,000",
    change: "+12",
    changeType: "positive" as const,
    icon: Vote,
    description: "DAO tokens held",
  },
  {
    title: "Proposals Voted",
    value: "47",
    change: "+3",
    changeType: "positive" as const,
    icon: Activity,
    description: "Total participation",
  },
  {
    title: "Success Rate",
    value: "78%",
    change: "+5%",
    changeType: "positive" as const,
    icon: Target,
    description: "Voted with majority",
  },
  {
    title: "Member Since",
    value: "Jan 2024",
    change: "8 months",
    changeType: "neutral" as const,
    icon: Calendar,
    description: "DAO membership",
  },
]

const votingHistory = [
  {
    id: 1,
    title: "Increase Treasury Allocation for AI Development",
    vote: "for",
    result: "passed",
    date: "2024-01-15",
    votingPower: 1000,
  },
  {
    id: 2,
    title: "Implement New Governance Voting Mechanism",
    vote: "for",
    result: "passed",
    date: "2024-01-10",
    votingPower: 950,
  },
  {
    id: 3,
    title: "Partnership with AI Research Institute",
    vote: "against",
    result: "failed",
    date: "2024-01-05",
    votingPower: 900,
  },
  {
    id: 4,
    title: "Update Token Economics Model",
    vote: "abstain",
    result: "passed",
    date: "2023-12-28",
    votingPower: 850,
  },
  {
    id: 5,
    title: "Establish Community Grant Program",
    vote: "for",
    result: "passed",
    date: "2023-12-20",
    votingPower: 800,
  },
]

const achievements = [
  {
    title: "Early Adopter",
    description: "Joined the DAO in its first month",
    icon: Award,
    earned: true,
    date: "Jan 2024",
  },
  {
    title: "Active Voter",
    description: "Voted on 25+ proposals",
    icon: Vote,
    earned: true,
    date: "Mar 2024",
  },
  {
    title: "Proposal Creator",
    description: "Created your first proposal",
    icon: Users,
    earned: false,
    date: null,
  },
  {
    title: "AI Enthusiast",
    description: "Used AI insights 50+ times",
    icon: Brain,
    earned: true,
    date: "May 2024",
  },
  {
    title: "Governance Expert",
    description: "Voted on 100+ proposals",
    icon: Target,
    earned: false,
    date: null,
  },
  {
    title: "Community Leader",
    description: "Referred 10+ new members",
    icon: TrendingUp,
    earned: false,
    date: null,
  },
]

const getVoteIcon = (vote: string) => {
  switch (vote) {
    case "for":
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case "against":
      return <XCircle className="h-4 w-4 text-red-500" />
    case "abstain":
      return <Clock className="h-4 w-4 text-gray-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getResultBadge = (result: string) => {
  switch (result) {
    case "passed":
      return (
        <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
          <CheckCircle className="h-3 w-3 mr-1" />
          Passed
        </Badge>
      )
    case "failed":
      return (
        <Badge className="bg-red-500/10 text-red-500 border-red-500/20">
          <XCircle className="h-3 w-3 mr-1" />
          Failed
        </Badge>
      )
    default:
      return (
        <Badge className="bg-gray-500/10 text-gray-500 border-gray-500/20">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </Badge>
      )
  }
}

export default function ProfilePage() {
  const { address, balance, isConnected } = useWallet()
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (!isConnected) {
    return (
      <MainLayout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center min-h-[60vh]"
        >
          <Card className="max-w-md mx-auto text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center">
                <User className="h-6 w-6 mr-2 text-primary" />
                Connect Your Wallet
              </CardTitle>
              <CardDescription>Connect your wallet to view your DAO profile and participation history.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Your profile shows voting history, achievements, and DAO participation metrics.
              </p>
              <Button className="bg-gradient-accent hover:opacity-90">Connect Wallet</Button>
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
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-bold">Profile</h1>
            <Badge className="bg-gradient-accent text-primary-foreground">
              <User className="h-3 w-3 mr-1" />
              DAO Member
            </Badge>
          </div>

          {/* Profile Card */}
          <Card className="bg-gradient-secondary border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <Avatar className="h-20 w-20 border-2 border-primary/20">
                  <AvatarImage src={`https://api.dicebear.com/7.x/shapes/svg?seed=${address}`} />
                  <AvatarFallback className="bg-gradient-accent text-primary-foreground text-lg font-bold">
                    {address?.slice(2, 4).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h2 className="text-xl font-bold">DAO Member</h2>
                    <Badge variant="secondary">Active</Badge>
                  </div>

                  <div className="flex items-center space-x-2 mb-3">
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                    <span className="font-mono text-sm">{formatAddress(address!)}</span>
                    <Button variant="ghost" size="sm" onClick={copyAddress} className="h-6 w-6 p-0">
                      {copied ? (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      ) : (
                        <Copy className="h-3 w-3 text-muted-foreground" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(`https://etherscan.io/address/${address}`, "_blank")}
                      className="h-6 w-6 p-0"
                    >
                      <ExternalLink className="h-3 w-3 text-muted-foreground" />
                    </Button>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      {balance} ETH Balance
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Member since Jan 2024
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {profileStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <div className="flex items-center mt-1">
                          <span
                            className={cn(
                              "text-xs",
                              stat.changeType === "positive"
                                ? "text-green-500"
                                : stat.changeType === "negative"
                                  ? "text-red-500"
                                  : "text-muted-foreground",
                            )}
                          >
                            {stat.changeType === "positive" && "+"}
                            {stat.change}
                          </span>
                          <span className="text-xs text-muted-foreground ml-1">{stat.description}</span>
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="bg-card/50 border border-border/50">
            <TabsTrigger value="history">Voting History</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Vote className="h-5 w-5 mr-2 text-primary" />
                    Voting History
                  </CardTitle>
                  <CardDescription>Your participation in DAO governance decisions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {votingHistory.map((vote, index) => (
                    <motion.div
                      key={vote.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg bg-accent/20 hover:bg-accent/30 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        {getVoteIcon(vote.vote)}
                        <div>
                          <h4 className="font-medium text-sm">{vote.title}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs text-muted-foreground">{vote.date}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{vote.votingPower} voting power</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            vote.vote === "for"
                              ? "border-green-500/50 text-green-500"
                              : vote.vote === "against"
                                ? "border-red-500/50 text-red-500"
                                : "border-gray-500/50 text-gray-500",
                          )}
                        >
                          {vote.vote}
                        </Badge>
                        {getResultBadge(vote.result)}
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-primary" />
                    Achievements
                  </CardTitle>
                  <CardDescription>Your DAO participation milestones and badges</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => {
                      const Icon = achievement.icon
                      return (
                        <motion.div
                          key={achievement.title}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className={cn(
                            "p-4 rounded-lg border transition-all duration-300",
                            achievement.earned
                              ? "bg-gradient-secondary border-primary/20 hover:border-primary/30"
                              : "bg-muted/20 border-muted/50 opacity-60",
                          )}
                        >
                          <div className="flex items-start space-x-3">
                            <div
                              className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center",
                                achievement.earned ? "bg-gradient-accent" : "bg-muted",
                              )}
                            >
                              <Icon
                                className={cn(
                                  "h-5 w-5",
                                  achievement.earned ? "text-primary-foreground" : "text-muted-foreground",
                                )}
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm mb-1">{achievement.title}</h4>
                              <p className="text-xs text-muted-foreground mb-2">{achievement.description}</p>
                              {achievement.earned && achievement.date && (
                                <Badge variant="secondary" className="text-xs">
                                  Earned {achievement.date}
                                </Badge>
                              )}
                              {!achievement.earned && (
                                <Badge variant="outline" className="text-xs opacity-60">
                                  Not earned
                                </Badge>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                      Participation Metrics
                    </CardTitle>
                    <CardDescription>Your engagement with DAO governance</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Voting Participation</span>
                        <span>78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Proposal Success Rate</span>
                        <span>85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>AI Insights Usage</span>
                        <span>92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-primary" />
                      AI Insights Impact
                    </CardTitle>
                    <CardDescription>How AI insights influenced your decisions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">94%</div>
                      <p className="text-sm text-muted-foreground">Decisions aligned with AI recommendations</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-xl font-semibold">143</div>
                        <p className="text-xs text-muted-foreground">AI insights viewed</p>
                      </div>
                      <div>
                        <div className="text-xl font-semibold">89%</div>
                        <p className="text-xs text-muted-foreground">Accuracy rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}
