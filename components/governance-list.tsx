"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Vote, Clock, CheckCircle, XCircle, Users, Plus, ThumbsUp, ThumbsDown, Minus, Loader2 } from "lucide-react"
import { getProposals, createProposal, voteOnProposal, type Proposal } from "@/lib/api"
import { useWallet } from "@/hooks/useWallet"
import { cn } from "@/lib/utils"

const statusConfig = {
  active: { icon: Clock, color: "text-blue-500", bg: "bg-blue-500/10", label: "Active" },
  passed: { icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10", label: "Passed" },
  failed: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10", label: "Failed" },
  executed: { icon: CheckCircle, color: "text-purple-500", bg: "bg-purple-500/10", label: "Executed" },
}

export function GovernanceList() {
  const [proposals, setProposals] = useState<Proposal[]>([])
  const [loading, setLoading] = useState(true)
  const [voting, setVoting] = useState<{ [key: number]: boolean }>({})
  const [creating, setCreating] = useState(false)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("all")
  const [newProposal, setNewProposal] = useState({ title: "", description: "" })
  const { isConnected } = useWallet()

  useEffect(() => {
    loadProposals()
  }, [])

  const loadProposals = async () => {
    setLoading(true)
    try {
      const data = await getProposals()
      setProposals(data)
    } catch (error) {
      console.error("Failed to load proposals:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (proposalId: number, support: "for" | "against" | "abstain") => {
    if (!isConnected) return

    setVoting((prev) => ({ ...prev, [proposalId]: true }))
    try {
      await voteOnProposal(proposalId, support)
      await loadProposals() // Refresh proposals
    } catch (error) {
      console.error("Failed to vote:", error)
    } finally {
      setVoting((prev) => ({ ...prev, [proposalId]: false }))
    }
  }

  const handleCreateProposal = async () => {
    if (!isConnected || !newProposal.title.trim() || !newProposal.description.trim()) return

    setCreating(true)
    try {
      await createProposal(newProposal.title, newProposal.description)
      setNewProposal({ title: "", description: "" })
      setCreateDialogOpen(false)
      await loadProposals()
    } catch (error) {
      console.error("Failed to create proposal:", error)
    } finally {
      setCreating(false)
    }
  }

  const getFilteredProposals = () => {
    if (activeTab === "all") return proposals
    return proposals.filter((proposal) => proposal.status === activeTab)
  }

  const calculateVotePercentage = (proposal: Proposal) => {
    const total = proposal.forVotes + proposal.againstVotes + proposal.abstainVotes
    if (total === 0) return { for: 0, against: 0, abstain: 0 }

    return {
      for: (proposal.forVotes / total) * 100,
      against: (proposal.againstVotes / total) * 100,
      abstain: (proposal.abstainVotes / total) * 100,
    }
  }

  const formatVotes = (votes: number) => {
    return new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(votes)
  }

  const getTimeRemaining = (endTime: string) => {
    const end = new Date(endTime)
    const now = new Date()
    const diff = end.getTime() - now.getTime()

    if (diff <= 0) return "Ended"

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

    if (days > 0) return `${days}d ${hours}h remaining`
    return `${hours}h remaining`
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-muted rounded w-1/3" />
              <div className="h-3 bg-muted rounded w-1/2" />
            </CardHeader>
            <CardContent>
              <div className="h-20 bg-muted rounded mb-4" />
              <div className="h-2 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Governance Proposals</h2>
          <p className="text-muted-foreground">Participate in DAO decision making</p>
        </div>

        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-accent hover:opacity-90" disabled={!isConnected}>
              <Plus className="h-4 w-4 mr-2" />
              Create Proposal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Create New Proposal</DialogTitle>
              <DialogDescription>Submit a new governance proposal for the DAO to vote on.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter proposal title..."
                  value={newProposal.title}
                  onChange={(e) => setNewProposal((prev) => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your proposal in detail..."
                  rows={4}
                  value={newProposal.description}
                  onChange={(e) => setNewProposal((prev) => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateProposal}
                  disabled={creating || !newProposal.title.trim() || !newProposal.description.trim()}
                  className="bg-gradient-accent hover:opacity-90"
                >
                  {creating && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Create Proposal
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-card/50 border border-border/50">
          <TabsTrigger value="all">All Proposals</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="passed">Passed</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
          <TabsTrigger value="executed">Executed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <AnimatePresence mode="popLayout">
            {getFilteredProposals().map((proposal, index) => {
              const config = statusConfig[proposal.status]
              const StatusIcon = config.icon
              const percentages = calculateVotePercentage(proposal)
              const isVotingInProgress = voting[proposal.id]

              return (
                <motion.div
                  key={proposal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/20 transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              #{proposal.id}
                            </Badge>
                            <Badge className={cn("text-xs", config.bg, config.color)}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {config.label}
                            </Badge>
                            {proposal.status === "active" && (
                              <Badge variant="secondary" className="text-xs">
                                <Clock className="h-3 w-3 mr-1" />
                                {getTimeRemaining(proposal.endTime)}
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-lg mb-2">{proposal.title}</CardTitle>
                          <CardDescription className="text-sm leading-relaxed">{proposal.description}</CardDescription>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {proposal.proposer}
                        </div>
                        <div className="flex items-center">
                          <Vote className="h-4 w-4 mr-1" />
                          {formatVotes(proposal.forVotes + proposal.againstVotes + proposal.abstainVotes)} votes
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Voting Progress */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-green-500 flex items-center">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            For: {formatVotes(proposal.forVotes)} ({percentages.for.toFixed(1)}%)
                          </span>
                          <span className="text-red-500 flex items-center">
                            <ThumbsDown className="h-4 w-4 mr-1" />
                            Against: {formatVotes(proposal.againstVotes)} ({percentages.against.toFixed(1)}%)
                          </span>
                          <span className="text-gray-500 flex items-center">
                            <Minus className="h-4 w-4 mr-1" />
                            Abstain: {formatVotes(proposal.abstainVotes)} ({percentages.abstain.toFixed(1)}%)
                          </span>
                        </div>

                        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="absolute left-0 top-0 h-full bg-green-500 transition-all duration-500"
                            style={{ width: `${percentages.for}%` }}
                          />
                          <div
                            className="absolute top-0 h-full bg-red-500 transition-all duration-500"
                            style={{
                              left: `${percentages.for}%`,
                              width: `${percentages.against}%`,
                            }}
                          />
                          <div
                            className="absolute top-0 h-full bg-gray-500 transition-all duration-500"
                            style={{
                              left: `${percentages.for + percentages.against}%`,
                              width: `${percentages.abstain}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Voting Buttons */}
                      {proposal.status === "active" && isConnected && (
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleVote(proposal.id, "for")}
                            disabled={isVotingInProgress}
                            className="flex-1 hover:bg-green-500/10 hover:border-green-500/50 hover:text-green-500"
                          >
                            {isVotingInProgress ? (
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                              <ThumbsUp className="h-4 w-4 mr-2" />
                            )}
                            Vote For
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleVote(proposal.id, "against")}
                            disabled={isVotingInProgress}
                            className="flex-1 hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-500"
                          >
                            {isVotingInProgress ? (
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                              <ThumbsDown className="h-4 w-4 mr-2" />
                            )}
                            Vote Against
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleVote(proposal.id, "abstain")}
                            disabled={isVotingInProgress}
                            className="flex-1 hover:bg-gray-500/10 hover:border-gray-500/50 hover:text-gray-500"
                          >
                            {isVotingInProgress ? (
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                              <Minus className="h-4 w-4 mr-2" />
                            )}
                            Abstain
                          </Button>
                        </div>
                      )}

                      {!isConnected && proposal.status === "active" && (
                        <div className="text-center py-2">
                          <p className="text-sm text-muted-foreground">Connect your wallet to vote</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </AnimatePresence>

          {getFilteredProposals().length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <Vote className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No proposals found</h3>
              <p className="text-muted-foreground">
                {activeTab === "all"
                  ? "No proposals have been created yet."
                  : `No ${activeTab} proposals at the moment.`}
              </p>
            </motion.div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
