import { useState } from 'react';
import FaucetTab from './FaucetHistory'; // Renamed to valid filename
import ClaimTab from './ClamiMoreSUI';  // Fixed spelling
import { useNetwork } from '../context/NetworkContext';

const App = () => {
  const [activeTab, setActiveTab] = useState<'faucet' | 'claim'>('faucet');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [suiBalance, setSuiBalance] = useState<number>(0);
  const [isConnecting, setIsConnecting] = useState(false);
    const { tokenName } = useNetwork();

   const handleConnectWallet = async () => {
    setIsConnecting(true);
    try {
      // Replace with actual wallet connection logic
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock wallet data
      const mockAddress = '0x1234567890abcdef1234567890abcdef12345678';
      const mockBalance = 10.5;
      
      setWalletAddress(mockAddress);
      setSuiBalance(mockBalance);
    } catch (error) {
      console.error('Wallet connection failed:', error);
    } finally {
      setIsConnecting(false);
    }
  };
  return (
    <div className="max-w-3xl mx-auto p-4 min-h-screen">
      <div className="rounded-2xl p-8">
        {/* Fixed font-geist class spacing */}
        <h1 className="text-4xl  text-Black dark:text-white font-bold text-center">
          { tokenName } Testnet Faucet
        </h1>
      </div>

      {/* Tab Switcher */}
      <div 
      role="tablist"
      aria-orientation="horizontal"
      className="h-9 items-center justify-center rounded-lg bg-zinc-100 p-1 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 grid w-full grid-cols-2 max-w-[550px] mx-auto my-4"
    >
      <button
        role="tab"
        aria-selected={activeTab === 'faucet'}
        data-state={activeTab === 'faucet' ? 'active' : 'inactive'}
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all ${
          activeTab === 'faucet'
            ? 'bg-white text-zinc-950 shadow dark:bg-zinc-950 dark:text-zinc-50'
            : 'hover:bg-zinc-200 dark:hover:bg-zinc-700'
        } ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:ring-offset-zinc-950 dark:focus-visible:ring-zinc-300`}
        onClick={() => setActiveTab('faucet')}
      >
        Faucet & History
      </button>

      <button
        role="tab"
        aria-selected={activeTab === 'claim'}
        data-state={activeTab === 'claim' ? 'active' : 'inactive'}
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all ${
          activeTab === 'claim'     
            ? 'bg-white text-zinc-950 shadow dark:bg-zinc-950 dark:text-zinc-50'
            : 'hover:bg-zinc-200 dark:hover:bg-zinc-700'
        } ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:ring-offset-zinc-950 dark:focus-visible:ring-zinc-300`}
        onClick={() => setActiveTab('claim'          )}
      >
        Claim More SUI
      </button>
    </div>

      {/* Content Area */}
      <div className="content-area">
        {activeTab === 'faucet' ? <FaucetTab /> :         <ClaimTab 
          walletAddress={walletAddress}
          onConnectWallet={handleConnectWallet}
          suiBalance={suiBalance}
        />
}
      </div>
    </div>
  );
};

export default App;