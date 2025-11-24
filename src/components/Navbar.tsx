import { useState, useEffect } from 'react';
import DarkTheme from '../Icons/DarkTheme';
import { ConnectModal, useWalletKit } from '@mysten/wallet-kit';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentNetwork, setCurrentNetwork] = useState<'sui' | 'solana'>('sui');
  const [showNetworkDropdown, setShowNetworkDropdown] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);
  
  // SUI Wallet
  const { 
    currentWallet: suiWallet, 
    isConnected: isSuiConnected, 
    signMessage: signSuiMessage, 
    disconnect: disconnectSui 
  } = useWalletKit();
  
  // Solana Wallet
  const {
    publicKey: solanaWallet,
    disconnect: disconnectSolana,
    connected: isSolanaConnected,
    connect: connectSolana
  } = useWallet();
  
  const [userAddress, setUserAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Automatically switch network based on connected wallet
  useEffect(() => {
    if (isSuiConnected) {
      setCurrentNetwork('sui');
    } else if (isSolanaConnected) {
      setCurrentNetwork('solana');
    }
  }, [isSuiConnected, isSolanaConnected]);

  // Set user address based on current network
  useEffect(() => {
    if (currentNetwork === 'sui' && isSuiConnected && suiWallet) {
      setUserAddress(suiWallet.accounts[0].address);
    } else if (currentNetwork === 'solana' && isSolanaConnected && solanaWallet) {
      setUserAddress(solanaWallet.toBase58()); // Use toBase58() for Solana addresses
    } else {
      setUserAddress(null);
    }
  }, [currentNetwork, isSuiConnected, suiWallet, isSolanaConnected, solanaWallet]);

  // Close wallet modal after successful connection
  useEffect(() => {
    if ((currentNetwork === 'sui' && isSuiConnected) || 
        (currentNetwork === 'solana' && isSolanaConnected)) {
      setShowWalletModal(false);
    }
  }, [isSuiConnected, isSolanaConnected, currentNetwork]);

  const handleConnect = async () => {
    try {
      setLoading(true);
      setError(null);
      setShowWalletModal(true);
    } catch (err) {
      setError("Failed to initiate connection");
    } finally {
      setLoading(false);
    }
  };

  const handleSign = async () => {
    try {
      if (currentNetwork === 'sui' && suiWallet) {
        const message = "Please sign this message to verify your identity";
        const result = await signSuiMessage({
          message: new TextEncoder().encode(message),
        });
        console.log("Signed SUI message:", result);
        setError("SUI Wallet connected successfully");
      } else if (currentNetwork === 'solana') {
        setError("Solana Wallet connected successfully");
      }
      
      setTimeout(() => setError(null), 2000);
    } catch (err) {
      setError('Signing cancelled or failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = () => {
    if (currentNetwork === 'sui') {
      disconnectSui();
    } else {
      disconnectSolana();
    }
    setUserAddress(null);
    setShowDropdown(false);
  };

  // Get network display name with icon
  const getNetworkDisplay = (network: 'sui' | 'solana') => {
    return network === 'sui' ? (
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-gradient-to-r from-[#6FB9FF] to-[#3F8CFF] rounded-full flex items-center justify-center">
          <span className="text-xs text-white font-bold">S</span>
        </div>
        <span>SUI</span>
      </div>
    ) : (
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-gradient-to-r from-[#9945FF] to-[#14F195] rounded-full flex items-center justify-center">
          <span className="text-xs text-white font-bold">S</span>
        </div>
        <span>Solana</span>
      </div>
    );
  };

  return (
    <header className="w-full flex justify-end gap-4 items-center py-4 px-4 sm:px-6 lg:px-8 backdrop-blur-sm dark:border-zinc-800">
      <div className="flex items-center gap-4 relative">
        {/* Network Selector */}
        <div className="relative">
          <button
            onClick={() => setShowNetworkDropdown(!showNetworkDropdown)}
            className="px-4 py-2 bg-gray-100 dark:bg-zinc-800 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors text-sm flex items-center gap-2"
          >
            {getNetworkDisplay(currentNetwork)}
            <svg 
              className={`w-4 h-4 transition-transform ${showNetworkDropdown ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showNetworkDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-800 rounded-lg shadow-lg border border-gray-200 dark:border-zinc-700 z-10">
              <button
                className={`w-full text-left px-4 py-2 ${currentNetwork === 'sui' ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-100 dark:hover:bg-zinc-700'} rounded-t-lg`}
                onClick={() => {
                  setCurrentNetwork('sui');
                  setShowNetworkDropdown(false);
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-[#6FB9FF] to-[#3F8CFF] rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">S</span>
                  </div>
                  <span>SUI Network</span>
                </div>
              </button>
              <button
                className={`w-full text-left px-4 py-2 ${currentNetwork === 'solana' ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-100 dark:hover:bg-zinc-700'} rounded-b-lg`}
                onClick={() => {
                  setCurrentNetwork('solana');
                  setShowNetworkDropdown(false);
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-[#9945FF] to-[#14F195] rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">S</span>
                  </div>
                  <span>Solana Network</span>
                </div>
              </button>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>
        )}
        
        {userAddress ? (
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="px-4 py-2 bg-gray-100 dark:bg-zinc-800 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors text-sm flex items-center gap-2"
            >
              <span className="font-mono dark:text-gray-300">
                {userAddress.slice(0, 6)}...{userAddress.slice(-4)}
              </span>
              <svg 
                className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-zinc-800 rounded-lg shadow-lg border border-gray-200 dark:border-zinc-700 z-10">
                <div className="p-4">
                  <p className="text-xs font-mono break-words text-gray-600 dark:text-gray-300 mb-2">
                    {userAddress}
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${currentNetwork === 'sui' ? 'bg-[#3F8CFF]' : 'bg-[#9945FF]'}`}></div>
                    <span className="text-sm">
                      {currentNetwork === 'sui' ? 'SUI Network' : 'Solana Network'}
                    </span>
                  </div>
                  <button
                    onClick={handleDisconnect}
                    className="w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={handleConnect}
            disabled={loading}
            className="flex items-center justify-center px-4 py-2 font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700"
          >
            {loading ? "Connecting..." : "Connect Wallet"}
          </button>
        )}

        {/* Wallet Connection Modals */}
        {showWalletModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg w-full max-w-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">
                  {currentNetwork === 'sui' ? 'Connect SUI Wallet' : 'Connect Solana Wallet'}
                </h3>
                <button 
                  onClick={() => setShowWalletModal(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {currentNetwork === 'sui' ? (
                <ConnectModal
                  open={showWalletModal}
                  onClose={() => {
                    setShowWalletModal(false);
                    setLoading(false);
                    setError(null);
                  }}
                />
              ) : (
                <div className="space-y-4">
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Connect your Solana wallet to access the ecosystem
                  </p>
                  <div className="flex justify-center">
                    <WalletMultiButton 
                      className="bg-gradient-to-r from-[#9945FF] to-[#14F195] hover:from-[#8a3de0] hover:to-[#12d888] text-white py-3 px-6 rounded-lg transition-all"
                    >
                      Connect Phantom Wallet
                    </WalletMultiButton>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={toggleTheme}
        className="h-9 w-9 rounded-lg flex items-center justify-center border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors duration-300"
        aria-label="Toggle theme"
      >
        <DarkTheme darkMode={darkMode} />
      </button>
    </header>
  );
};

export default Header;