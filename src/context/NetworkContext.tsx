import React, { createContext, useContext, useState, type ReactNode } from 'react';

type Network = 'sui' | 'solana';

interface NetworkContextType {
  network: Network;
  setNetwork: (network: Network) => void;
  tokenName: string;
}

const NetworkContext = createContext<NetworkContextType | undefined>(undefined);

export const NetworkProvider = ({ children }: { children: ReactNode }) => {
  const [network, setNetwork] = useState<Network>('sui');
  const tokenName = network === 'sui' ? 'SUI' : 'SOL';

  return (
    <NetworkContext.Provider value={{ network, setNetwork, tokenName }}>
      {children}
    </NetworkContext.Provider>
  );
};

export const useNetwork = () => {
  const context = useContext(NetworkContext);
  if (!context) {
    throw new Error('useNetwork must be used within a NetworkProvider');
  }
  return context;
};