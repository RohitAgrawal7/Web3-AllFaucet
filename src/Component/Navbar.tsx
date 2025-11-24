import { useState, useEffect } from 'react';
import DarkTheme from '../Icons/DarkTheme';
import { ConnectModal, useWalletKit } from '@mysten/wallet-kit';

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);
  const { currentWallet, isConnected, signMessage, disconnect } = useWalletKit();
  const [showModal, setShowModal] = useState(false);
  const [userAddress, setUserAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleConnect = async () => {
    try {
      setLoading(true);
      setError(null);
      setShowModal(true);
    } catch (err) {
      setError("Failed to initiate connection");
    }
  };

  const handleSign = async () => {
    try {
      if (!currentWallet) return;

      // This will automatically open wallet for signing
      const message = "Please sign this message to verify your identity";
      const result = await signMessage({
        message: new TextEncoder().encode(message),
      });
      
      console.log("Signed message:", result);
      setUserAddress(currentWallet.accounts[0].address);
      setError("Wallet connected successfully");
      setTimeout(() => setError(null), 2000); // Hide message after 2s
    } catch (err) {
      setError('');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = () => {
    disconnect();
    setUserAddress(null);
    setShowDropdown(false);
  };

  useEffect(() => {
    if (isConnected && currentWallet && !userAddress) {
      handleSign();
    }
  }, [isConnected, currentWallet]);

  return (
    <header className="w-full flex justify-end gap-4 items-center py-4 px-4 sm:px-6 lg:px-8 backdrop-blur-sm dark:border-zinc-800">
      <div className="flex items-center gap-4 relative">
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
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-zinc-800 rounded-lg shadow-lg border border-gray-200 dark:border-zinc-700">
                <div className="p-4">
                  <p className="text-sm font-mono break-words text-gray-600 dark:text-gray-300 mb-2">
                    {userAddress}
                  </p>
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

        <ConnectModal
          open={showModal}
          onClose={() => {
            setShowModal(false);
            setLoading(false);
            setError(null);
          }}
        />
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