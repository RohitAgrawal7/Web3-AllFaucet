
import { useState, useEffect } from 'react';
import { ClaimTab } from './ClamiMoreSUI';

export default function SUIEcosystemDashboard() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [suiBalance, setSuiBalance] = useState(100);
  const [isConnecting, setIsConnecting] = useState(false);
  
  // Initialize from localStorage
  useEffect(() => {
    const storedAddress = localStorage.getItem('walletAddress');
    const storedBalance = localStorage.getItem('suiBalance');
    
    if (storedAddress) {
      setWalletAddress(storedAddress);
    }
    
    if (storedBalance) {
      setSuiBalance(parseFloat(storedBalance));
    }
  }, []);
  
  const handleConnectWallet = () => {
    setIsConnecting(true);
    
    // Simulate wallet connection
    setTimeout(() => {
      const newAddress = `0x${Array.from({length: 64}, () => 
        Math.floor(Math.random() * 16).toString(16)).join('')}`;
      
      setWalletAddress(newAddress);
      localStorage.setItem('walletAddress', newAddress);
      setIsConnecting(false);
    }, 1000);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.14.141-.259.259-.374.261l.213-3.053 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold">SUI Ecosystem Dashboard</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Testnet Access Portal</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {walletAddress ? (
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                <div className="text-right">
                  <div className="font-semibold">{suiBalance.toFixed(2)} SUI</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 dark:text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
              </div>
            ) : (
              <button
                onClick={handleConnectWallet}
                disabled={isConnecting}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                {isConnecting ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Connecting...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    Connect Wallet
                  </>
                )}
              </button>
            )}
          </div>
        </header>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">SUI Ecosystem Rewards</h2>
          
          <ClaimTab 
            walletAddress={walletAddress}
            onConnectWallet={handleConnectWallet}
            suiBalance={suiBalance}
          />
        </div>
        
        <footer className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>SUI Ecosystem Dashboard - Frontend Demo</p>
          <p className="mt-2">This is a demonstration interface. All data is stored locally in your browser.</p>
        </footer>
      </div>
    </div>
  );
}
