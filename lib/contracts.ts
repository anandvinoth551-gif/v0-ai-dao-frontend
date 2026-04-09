export const DAO_CONTRACT_ABI = [
  // Governance functions
  "function propose(string memory description, address[] memory targets, uint256[] memory values, bytes[] memory calldatas) external returns (uint256)",
  "function vote(uint256 proposalId, uint8 support) external",
  "function execute(uint256 proposalId) external",
  "function getProposal(uint256 proposalId) external view returns (tuple(uint256 id, address proposer, string description, uint256 startTime, uint256 endTime, uint256 forVotes, uint256 againstVotes, uint256 abstainVotes, bool executed))",
  "function getProposalCount() external view returns (uint256)",

  // Token functions
  "function balanceOf(address account) external view returns (uint256)",
  "function totalSupply() external view returns (uint256)",
  "function transfer(address to, uint256 amount) external returns (bool)",

  // Events
  "event ProposalCreated(uint256 indexed proposalId, address indexed proposer, string description)",
  "event VoteCast(address indexed voter, uint256 indexed proposalId, uint8 support, uint256 weight)",
  "event ProposalExecuted(uint256 indexed proposalId)",
]

export const DAO_CONTRACT_ADDRESS = "0x1234567890123456789012345678901234567890" // Placeholder address

export const SUPPORTED_CHAINS = {
  1: { name: "Ethereum Mainnet", rpcUrl: "https://mainnet.infura.io/v3/" },
  5: { name: "Goerli Testnet", rpcUrl: "https://goerli.infura.io/v3/" },
  11155111: { name: "Sepolia Testnet", rpcUrl: "https://sepolia.infura.io/v3/" },
}
