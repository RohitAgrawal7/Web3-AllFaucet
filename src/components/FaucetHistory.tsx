import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { requestFaucetTokens, getTransactionHistory } from '../service/faucetservice';
import type { Transaction } from '../service/faucetservice';
import { useNetwork } from '../context/NetworkContext';


const FaucetTab = () => {
  const { tokenName } = useNetwork();
  const [address, setAddress] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const isValidSuiAddress = (address: string): boolean => {
    return /^0x[a-fA-F0-9]{64}$/.test(address);
  };

  useEffect(() => {
    const fetchTransactions = async () => {
      setIsLoading(true);
      setHistoryError(null);
      try {
        const data = await getTransactionHistory();
        setTransactions(data);
      } catch (err: any) {
        setHistoryError(err.message || 'Failed to load transaction history');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
    const interval = setInterval(fetchTransactions, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!address) {
      setSubmitError('Please enter an address');
      return;
    }

    if (!isValidSuiAddress(address)) {
      setSubmitError('Invalid Sui address. Please enter a valid 64-character hexadecimal address starting with 0x');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setSuccessMessage(null);

    try {
      const response = await requestFaucetTokens(address);

      if (response.status === 'SUCCESS' || response.status === 'PENDING') {
        setSuccessMessage(`Success! Transaction ID: ${response.transactionId} (Status: ${response.status})`);
        const updatedTransactions = await getTransactionHistory();
        setTransactions(updatedTransactions);
        setAddress('');
      } else {
        setSubmitError(response.message || 'Request failed. Please try again.');
      }
    } catch (err: any) {
      setSubmitError(err.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const viewTransaction = (txId: string) => {
    window.open(`https://suiexplorer.com/tx/${encodeURIComponent(txId)}`, '_blank', 'noopener,noreferrer');
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTime = (time: string | number) => {
    return formatDistanceToNow(new Date(time), { addSuffix: true });
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100';
      case 'FAILED':
        return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100';
    }
  };

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="p-6 rounded-lg shadow text-black dark:text-white">
        <h2 className="text-xl font-semibold mb-4">Claim 0.5 Testnet {tokenName}</h2>

        {successMessage && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md" aria-live="polite">
            {successMessage}
          </div>
        )}
        {submitError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md" aria-live="polite">
            {submitError}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="address-input" className="text-sm font-medium leading-none">
            Address
          </label>
          <input
            id="address-input"
            className="flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300 border-black"
            placeholder="0xa7df4k..."
            aria-describedby="address-description"
            name="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={isSubmitting}
          />
          <p id="address-description" className="text-[0.8rem] text-zinc-500 dark:text-zinc-400">
            Input {tokenName} Address
          </p>
        </div>

        <button
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-zinc-300 text-zinc-50 shadow dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 h-9 px-4 py-2 bg-blue-800 hover:bg-blue-900 mt-4"
          type="submit"
          disabled={isSubmitting || !address}
          aria-label="Submit faucet request"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            'Submit'
          )}
        </button>
      </form>

      <div className="p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Transaction History</h2>

        <div className="relative">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : historyError ? (
            <div className="text-center py-4 text-red-500">{historyError}</div>
          ) : sortedTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No transactions found
            </div>
          ) : (
            <div className="space-y-2">
              {sortedTransactions.map((tx) => (
                <div key={tx.transactionId} className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-gray-800 overflow-hidden transition-all hover:shadow-md mb-2">
                  <div className="flex flex-col space-y-1.5 p-6 py-3 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border-b dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="tracking-tight text-base font-medium text-gray-900 dark:text-gray-100">
                        Transaction
                      </div>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusStyles(tx.status)}`}>
                        {tx.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <div className="font-mono text-xs text-gray-500 dark:text-gray-400 truncate max-w-[40%]">
                        {tx.transactionId}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => copyToClipboard(tx.transactionId)}
                          className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium border border-zinc-200 bg-white shadow-sm hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 rounded-md text-xs text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100 transition-colors h-7 px-2"
                          aria-label="Copy transaction ID"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3 sm:mr-1 mr-0"
                          >
                            <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                          </svg>
                          <span className="hidden sm:inline">Copy ID</span>
                        </button>
                        <button
                          onClick={() => viewTransaction(tx.transactionId)}
                          className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium border border-zinc-200 bg-white shadow-sm hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 rounded-md text-xs text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100 transition-colors h-7 px-2"
                          aria-label="View transaction on Sui Explorer"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3 sm:mr-1 mr-0"
                          >
                            <path d="M15 3h6v6"></path>
                            <path d="M10 14 21 3"></path>
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          </svg>
                          <span className="hidden sm:inline">View</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 py-2">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                      <div>
                        <p className="font-medium text-gray-500 dark:text-gray-400">Amount</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{tx.amount}</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-500 dark:text-gray-400">Recipient</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{formatAddress(tx.recipient)}</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-500 dark:text-gray-400">Time</p>
                        <div className="font-semibold text-gray-900 dark:text-gray-100 text-nowrap">
                          <span>{formatTime(tx.time)}</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-gray-500 dark:text-gray-400">Execute Epoch</p>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{tx.executeEpoch}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-gray-800 to-transparent pointer-events-none rounded-b-md w-full"></div>
        </div>
      </div>
    </div>
  );
};

export default FaucetTab;