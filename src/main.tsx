import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { WalletKitProvider } from '@mysten/wallet-kit';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-wallets';
import { NetworkProvider } from './context/NetworkContext';

const wallets = [
  new PhantomWalletAdapter(),
];
const endpoint = 'https://api.devnet.solana.com';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NetworkProvider>
      <WalletKitProvider>
        <ConnectionProvider endpoint={endpoint}>
          <WalletProvider wallets={wallets} autoConnect>
            <WalletModalProvider>
              <App />
            </WalletModalProvider>
          </WalletProvider>
        </ConnectionProvider>
      </WalletKitProvider>
    </NetworkProvider>
  </StrictMode>
)
