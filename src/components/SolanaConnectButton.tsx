"use client";

import React, { type FC, type ReactNode, useMemo, useState, useEffect } from "react";
import {
  ConnectionProvider,
  WalletProvider,
  useWallet,
  useConnection,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base"; 
import { 
  WalletModalProvider,
  WalletMultiButton,
  useWalletModal
} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
  LedgerWalletAdapter,
//   SlopeWalletAdapter,
} from "@solana/wallet-adapter-wallets";
import "@solana/wallet-adapter-react-ui/styles.css";

interface SolanaProviderProps {
  children: ReactNode;
}

export const SolanaProvider: FC<SolanaProviderProps> = ({ children }) => {
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
      new LedgerWalletAdapter(),
    //   new SlopeWalletAdapter(),
    ],
    []
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

interface SolanaConnectButtonProps {
  onConnected: (address: string) => void;
}

export const SolanaConnectButton: FC<SolanaConnectButtonProps> = ({ onConnected }) => {
  const { setVisible } = useWalletModal();
  const { publicKey, connected } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (connected && publicKey) {
      onConnected(publicKey.toString());
      fetchBalance();
    }
  }, [connected, publicKey]);

  const fetchBalance = async () => {
    if (!publicKey) return;
    
    try {
      setLoading(true);
      const balance = await connection.getBalance(publicKey);
      setBalance(balance / 1000000000); // Convert lamports to SOL
    } catch (err) {
      setError("Failed to fetch balance");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = () => {
    setVisible(true);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {!connected ? (
        <button
          onClick={handleConnect}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Connect Solana Wallet
        </button>
      ) : (
        <div className="text-center">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.29289 8.29289C4.68342 7.90237 5.31658 7.90237 5.70711 8.29289L12 14.5858L18.2929 8.29289C18.6834 7.90237 19.3166 7.90237 19.7071 8.29289C20.0976 8.68342 20.0976 9.31658 19.7071 9.70711L12.7071 16.7071C12.3166 17.0976 11.6834 17.0976 11.2929 16.7071L4.29289 9.70711C3.90237 9.31658 3.90237 8.68342 4.29289 8.29289Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">Solana Wallet Connected</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {publicKey?.toString().slice(0, 6)}...{publicKey?.toString().slice(-4)}
                </p>
              </div>
            </div>
            
            {loading ? (
              <div className="mt-2 flex justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-500"></div>
              </div>
            ) : balance !== null ? (
              <div className="mt-2 bg-white dark:bg-gray-700 rounded-lg p-3 shadow-inner">
                <p className="text-lg font-bold text-purple-600 dark:text-purple-300">
                  {balance.toFixed(2)} SOL
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Available Balance</p>
              </div>
            ) : null}
          </div>
          
          <button
            onClick={() => setVisible(true)}
            className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
          >
            Change Wallet
          </button>
        </div>
      )}
      
      {error && (
        <div className="mt-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Hidden button to trigger the default modal */}
      <div className="hidden">
        <WalletMultiButton />
      </div>
    </div>
  );
};