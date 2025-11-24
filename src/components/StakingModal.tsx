import { useState, useEffect } from 'react';


 export const StakingModal = ({ 
  open, 
  onOpenChange, 
  walletAddress, 
  suiBalance = 0 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  walletAddress: string | null;
  suiBalance?: number;
}) => {
  const [stakeAmount, setStakeAmount] = useState('1.00');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    amount: number;
    transactionId: string;
  } | null>(null);

  const validator = {
    name: 'n1stake',
    address: '0x1290ab8bca1c136d2b86967674a43a0f5cb30b352f90233cc37ebf7452b96787',
    link: 'https://suivision.xyz/validator/0x1290ab8bca1c136d2b86967674a43a0f5cb30b352f90233cc37ebf7452b96787',
  };

  useEffect(() => {
    if (open) {
      setStakeAmount('1.00');
      setError(null);
      setSuccessData(null);
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!walletAddress) {
      setError('Please connect a wallet');
      return;
    }

    const amount = parseFloat(stakeAmount);
    
    if (isNaN(amount) || amount < 1) {
      setError('Minimum stake amount is 1 SUI');
      return;
    }
    
    if (amount > suiBalance) {
      setError(`Insufficient balance. Available: ${suiBalance.toFixed(2)} SUI`);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    
    try {
      // Simulate API request
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate mock transaction
      const transactionId = `stake_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      
      setSuccessData({
        amount,
        transactionId
      });
      
      // Update balance in localStorage
      const newBalance = suiBalance - amount;
      localStorage.setItem('suiBalance', newBalance.toString());
      
      // Add to transaction history
      const transactions = JSON.parse(localStorage.getItem('stakingTransactions') || '[]');
      transactions.unshift({
        id: transactionId,
        amount: amount.toFixed(6) + ' SUI',
        recipient: walletAddress,
        time: new Date().toISOString(),
        executeEpoch: Math.floor(Math.random() * 1000) + 700,
        status: 'SUCCESS'
      });
      localStorage.setItem('stakingTransactions', JSON.stringify(transactions));
      
      setStakeAmount('1.00');
    } catch (err) {
      setError('Failed to stake SUI. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${open ? '' : 'hidden'}`}>
      <div className="absolute inset-0 bg-black opacity-50" onClick={() => onOpenChange(false)}></div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg z-10 w-full max-w-md p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Stake SUI</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Enter the amount of SUI you want to stake
            </p>
          </div>
          
          <button
            className="rounded-sm p-1 opacity-70 transition-opacity hover:opacity-100"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
          <span className="mr-2">Validator:</span>
          <a
            className="flex items-center font-medium text-blue-600 hover:underline dark:text-blue-400"
            href={validator.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {validator.name}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="ml-1 h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
          </a>
        </div>

        {walletAddress && (
          <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700 mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500 dark:text-gray-400">Connected Address:</span>
              <span className="font-mono text-sm">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label
                htmlFor="stake-amount"
                className="font-medium text-gray-700 dark:text-gray-300"
              >
                Amount to Stake (SUI)
              </label>
              <div className="text-gray-500 dark:text-gray-400">
                Balance: <span className="font-semibold">{suiBalance.toFixed(2)}</span> SUI
              </div>
            </div>
            
            <input
              id="stake-amount"
              type="number"
              min="1"
              step="0.1"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              className="mt-1 block w-full h-10 rounded-lg border border-gray-300 bg-white px-4 py-2 text-base shadow-sm transition-colors placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:placeholder:text-zinc-400"
              aria-describedby="stake-amount-description"
              disabled={isSubmitting}
            />
            
            <p id="stake-amount-description" className="text-xs text-gray-500 dark:text-gray-400">
              Minimum stake is 1 SUI
            </p>
          </div>

          {error && (
            <div className="rounded-md bg-red-100 p-3 text-sm text-red-700">
              {error}
            </div>
          )}
          
          {successData && (
            <div className="rounded-md bg-green-100 p-3 text-sm text-green-700">
              <p>Successfully staked {successData.amount} SUI!</p>
              <div className="mt-2">
                <p className="font-mono text-xs break-all">{successData.transactionId}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end sm:space-x-2">
            <button
              type="button"
              className="h-10 w-full items-center justify-center rounded-md border border-zinc-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:bg-gray-700 dark:hover:bg-gray-600 sm:w-auto"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting || !walletAddress}
              className="h-10 w-full inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus:outline-none disabled:opacity-50 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Staking...
                </>
              ) : (
                'Stake SUI'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StakingModal;
