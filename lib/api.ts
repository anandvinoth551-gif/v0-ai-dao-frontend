// Mock API functions for development
export interface PortfolioData {
  totalValue: number
  tokens: Array<{
    symbol: string
    balance: number
    value: number
    change24h: number
  }>
  history: Array<{
    date: string
    value: number
  }>
}

export interface Proposal {
  id: number
  title: string
  description: string
  proposer: string
  status: "active" | "passed" | "failed" | "executed"
  forVotes: number
  againstVotes: number
  abstainVotes: number
  startTime: string
  endTime: string
  executionTime?: string
}

export interface AIExplanation {
  id: number
  topic: string
  question: string
  explanation: string
  complexity: "beginner" | "intermediate" | "advanced"
  tags: string[]
  timestamp: string
}

export async function getPortfolioData(): Promise<PortfolioData> {
  // Mock data - replace with actual API calls
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalValue: 125000,
        tokens: [
          { symbol: "DAO", balance: 1000, value: 50000, change24h: 5.2 },
          { symbol: "ETH", balance: 25, value: 62500, change24h: -2.1 },
          { symbol: "USDC", balance: 12500, value: 12500, change24h: 0.1 },
        ],
        history: Array.from({ length: 30 }, (_, i) => ({
          date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          value: 100000 + Math.random() * 50000,
        })),
      })
    }, 500)
  })
}

export async function getProposals(): Promise<Proposal[]> {
  // Mock data - replace with actual contract calls
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "Increase Treasury Allocation for AI Development",
          description:
            "Proposal to allocate 500,000 DAO tokens from treasury for AI research and development initiatives.",
          proposer: "0x1234...5678",
          status: "active",
          forVotes: 750000,
          againstVotes: 250000,
          abstainVotes: 50000,
          startTime: "2024-01-15T10:00:00Z",
          endTime: "2024-01-22T10:00:00Z",
        },
        {
          id: 2,
          title: "Implement New Governance Voting Mechanism",
          description: "Upgrade the voting system to include quadratic voting for more democratic decision making.",
          proposer: "0x9876...4321",
          status: "passed",
          forVotes: 1200000,
          againstVotes: 300000,
          abstainVotes: 100000,
          startTime: "2024-01-08T10:00:00Z",
          endTime: "2024-01-15T10:00:00Z",
          executionTime: "2024-01-16T10:00:00Z",
        },
        {
          id: 3,
          title: "Partnership with AI Research Institute",
          description:
            "Establish strategic partnership with leading AI research institutions for collaborative projects.",
          proposer: "0x5555...7777",
          status: "failed",
          forVotes: 400000,
          againstVotes: 800000,
          abstainVotes: 200000,
          startTime: "2024-01-01T10:00:00Z",
          endTime: "2024-01-08T10:00:00Z",
        },
      ])
    }, 300)
  })
}

export async function getAIExplanations(): Promise<AIExplanation[]> {
  // Mock data - replace with actual AI API calls
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          topic: "Governance Tokens",
          question: "How do governance tokens work in DAOs?",
          explanation:
            "Governance tokens represent voting power in decentralized autonomous organizations. Token holders can propose changes, vote on proposals, and influence the direction of the protocol. The more tokens you hold, the more voting power you have, though some DAOs implement mechanisms like quadratic voting to prevent whale dominance.",
          complexity: "beginner",
          tags: ["governance", "tokens", "voting"],
          timestamp: "2024-01-15T14:30:00Z",
        },
        {
          id: 2,
          topic: "Treasury Management",
          question: "What are the best practices for DAO treasury management?",
          explanation:
            "Effective DAO treasury management involves diversification across multiple assets, maintaining sufficient liquidity for operations, implementing multi-signature security, regular auditing, and transparent reporting. Many DAOs allocate funds across stablecoins for stability, governance tokens for alignment, and growth assets for long-term value creation.",
          complexity: "intermediate",
          tags: ["treasury", "management", "diversification"],
          timestamp: "2024-01-15T12:15:00Z",
        },
        {
          id: 3,
          topic: "Smart Contract Security",
          question: "How can DAOs ensure smart contract security?",
          explanation:
            "DAO smart contract security requires multiple layers: formal verification, extensive testing, professional audits, bug bounty programs, gradual rollouts, and emergency pause mechanisms. Time-locks on critical functions, multi-signature requirements, and regular security reviews are essential. Consider using battle-tested frameworks and following established security patterns.",
          complexity: "advanced",
          tags: ["security", "smart-contracts", "audits"],
          timestamp: "2024-01-15T09:45:00Z",
        },
      ])
    }, 400)
  })
}

export async function createProposal(
  title: string,
  description: string,
): Promise<{ success: boolean; proposalId?: number }> {
  // Mock function - replace with actual contract interaction
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, proposalId: Math.floor(Math.random() * 1000) + 100 })
    }, 1000)
  })
}

export async function voteOnProposal(
  proposalId: number,
  support: "for" | "against" | "abstain",
): Promise<{ success: boolean }> {
  // Mock function - replace with actual contract interaction
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true })
    }, 800)
  })
}
