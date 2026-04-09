"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet, Copy, ExternalLink, Loader2, CheckCircle, AlertCircle, Zap, Shield } from "lucide-react"
import { useWallet } from "@/hooks/useWallet"
import { SUPPORTED_CHAINS } from "@/lib/contracts"

export function WalletConnect() {
  const { address, balance, isConnected, isConnecting, chainId, connectWallet, disconnectWallet } = useWallet()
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

  const formatBalance = (bal: string) => {
    return Number.parseFloat(bal).toFixed(4)
  }

  const getChainName = (id: number | null) => {
    if (!id) return "Unknown"
    return SUPPORTED_CHAINS[id as keyof typeof SUPPORTED_CHAINS]?.name || `Chain ${id}`
  }

  const isUnsupportedChain = chainId && !SUPPORTED_CHAINS[chainId as keyof typeof SUPPORTED_CHAINS]

  if (!isConnected) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={connectWallet}
          disabled={isConnecting}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl ai-glow group relative overflow-hidden"
          size="lg"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          <div className="relative z-10 flex items-center">
            {isConnecting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                <span>Connecting...</span>
                <motion.div
                  className="ml-2 flex space-x-1"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <div className="w-1 h-1 bg-current rounded-full" />
                  <div className="w-1 h-1 bg-current rounded-full" />
                  <div className="w-1 h-1 bg-current rounded-full" />
                </motion.div>
              </>
            ) : (
              <>
                <Wallet className="mr-2 h-4 w-4 group-hover:animate-pulse" />
                <span>Connect Wallet</span>
                <Zap className="ml-2 h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
              </>
            )}
          </div>
        </Button>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="glass-card border-primary/30 shadow-2xl hover:shadow-3xl transition-all duration-300 hover-lift">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <motion.div
                  className="w-12 h-12 bg-gradient-ai rounded-xl flex items-center justify-center shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(96, 165, 250, 0.3)",
                      "0 0 30px rgba(147, 51, 234, 0.4)",
                      "0 0 20px rgba(96, 165, 250, 0.3)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Wallet className="h-6 w-6 text-white" />
                </motion.div>

                <motion.div
                  className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-background flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.div
                    className="w-2 h-2 bg-white rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  />
                </motion.div>

                <motion.div
                  className="absolute -bottom-1 -left-1 w-4 h-4 bg-blue-500 rounded-full border border-background flex items-center justify-center"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.4, type: "spring" }}
                >
                  <Shield className="h-2 w-2 text-white" />
                </motion.div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm font-medium bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                    {formatAddress(address!)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyAddress}
                    className="h-6 w-6 p-0 hover:bg-primary/20 rounded-full"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.div
                          key="check"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <CheckCircle className="h-3 w-3 text-green-500" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Copy className="h-3 w-3" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>

                <div className="flex items-center space-x-2">
                  <motion.span
                    className="text-sm font-medium bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {formatBalance(balance!)} ETH
                  </motion.span>
                  <Badge
                    variant={isUnsupportedChain ? "destructive" : "secondary"}
                    className={`text-xs transition-all duration-300 ${
                      isUnsupportedChain
                        ? "animate-pulse"
                        : "bg-gradient-to-r from-primary/20 to-accent/20 text-primary border-primary/30"
                    }`}
                  >
                    {isUnsupportedChain && <AlertCircle className="w-3 h-3 mr-1" />}
                    {getChainName(chainId)}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(`https://etherscan.io/address/${address}`, "_blank")}
                  className="h-8 w-8 p-0 hover:bg-primary/20 rounded-full"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={disconnectWallet}
                  className="hover:bg-destructive/20 hover:text-destructive hover:border-destructive/50 bg-transparent transition-all duration-300"
                >
                  Disconnect
                </Button>
              </motion.div>
            </div>
          </div>

          {isUnsupportedChain && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 p-3 bg-destructive/10 border border-destructive/30 rounded-lg"
            >
              <motion.p
                className="text-sm text-destructive flex items-center"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                <AlertCircle className="w-4 h-4 mr-2 animate-pulse" />
                Unsupported network. Please switch to a supported chain.
              </motion.p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
