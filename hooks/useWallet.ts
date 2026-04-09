"use client"

import { useState, useEffect, useCallback } from "react"
import { ethers } from "ethers"

interface WalletState {
  address: string | null
  balance: string | null
  isConnected: boolean
  isConnecting: boolean
  chainId: number | null
  provider: ethers.BrowserProvider | null
  signer: ethers.JsonRpcSigner | null
}

declare global {
  interface Window {
    ethereum?: any
  }
}

export function useWallet() {
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    balance: null,
    isConnected: false,
    isConnecting: false,
    chainId: null,
    provider: null,
    signer: null,
  })

  const connectWallet = useCallback(async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("Please install MetaMask!")
      return
    }

    setWalletState((prev) => ({ ...prev, isConnecting: true }))

    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const accounts = await provider.send("eth_requestAccounts", [])
      const signer = await provider.getSigner()
      const address = await signer.getAddress()
      const balance = await provider.getBalance(address)
      const network = await provider.getNetwork()

      setWalletState({
        address,
        balance: ethers.formatEther(balance),
        isConnected: true,
        isConnecting: false,
        chainId: Number(network.chainId),
        provider,
        signer,
      })
    } catch (error) {
      console.error("Failed to connect wallet:", error)
      setWalletState((prev) => ({ ...prev, isConnecting: false }))
    }
  }, [])

  const disconnectWallet = useCallback(() => {
    setWalletState({
      address: null,
      balance: null,
      isConnected: false,
      isConnecting: false,
      chainId: null,
      provider: null,
      signer: null,
    })
  }, [])

  const switchChain = useCallback(async (chainId: number) => {
    if (!window.ethereum) return

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      })
    } catch (error: any) {
      // Chain not added to MetaMask
      if (error.code === 4902) {
        console.error("Chain not added to MetaMask")
      }
    }
  }, [])

  const getContract = useCallback(
    (contractAddress: string, abi: any[]) => {
      if (!walletState.signer) return null
      return new ethers.Contract(contractAddress, abi, walletState.signer)
    },
    [walletState.signer],
  )

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet()
      } else {
        connectWallet()
      }
    }

    const handleChainChanged = () => {
      connectWallet()
    }

    const handleDisconnect = () => {
      disconnectWallet()
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)
    window.ethereum.on("disconnect", handleDisconnect)

    // Check if already connected
    window.ethereum
      .request({ method: "eth_accounts" })
      .then((accounts: string[]) => {
        if (accounts.length > 0) {
          connectWallet()
        }
      })
      .catch(console.error)

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
      window.ethereum?.removeListener("chainChanged", handleChainChanged)
      window.ethereum?.removeListener("disconnect", handleDisconnect)
    }
  }, [connectWallet, disconnectWallet])

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    switchChain,
    getContract,
  }
}
