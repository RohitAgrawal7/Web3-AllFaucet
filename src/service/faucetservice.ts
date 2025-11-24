// Mock service implementation
const FAUCET_TRANSACTIONS_KEY = 'faucet_transactions';

export type Transaction = {
  transactionId: string;
  address: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  timestamp: number;
  message?: string;
  amount: string;
  recipient: string;
  time: string;
  executeEpoch: string;
};

const getTransactionHistory = (): Promise<Transaction[]> => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      const storedTransactions = localStorage.getItem(FAUCET_TRANSACTIONS_KEY);
      const transactions = storedTransactions ? JSON.parse(storedTransactions) : [];
      resolve(transactions);
    }, 500);
  });
};

const requestFaucetTokens = (address: string): Promise<{
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  transactionId: string;
  message?: string;
}> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Validate address format
      if (!/^0x[a-fA-F0-9]{64}$/.test(address)) {
        resolve({
          status: 'FAILED',
          transactionId: '',
          message: 'Invalid SUI address format'
        });
        return;
      }

      // Simulate transaction
      const transactionId = Math.random().toString(36).substring(2, 15);
      const transaction: Transaction = {
        transactionId,
        address,
        
        status: 'SUCCESS',
        timestamp: Date.now(),
        message: 'Tokens sent successfully',
        amount: '0.500000 SUI',
        recipient: address,
        time: new Date().toISOString(),
        executeEpoch: Math.floor(Math.random() * 1000 + 700).toString()
      };

      // Store transaction
      const storedTransactions = localStorage.getItem(FAUCET_TRANSACTIONS_KEY);
      const transactions: Transaction[] = storedTransactions ? JSON.parse(storedTransactions) : [];
      transactions.unshift(transaction);
      localStorage.setItem(FAUCET_TRANSACTIONS_KEY, JSON.stringify(transactions));

      resolve({
        status: 'SUCCESS',
        transactionId,
        message: 'Tokens sent successfully'
      });
    }, 1000);
  });
};

export { getTransactionHistory, requestFaucetTokens };


//       // Create new transaction
//       const transactionId = `tx_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
//       const newTransaction: Transaction = {
//         id: transactionId,
//         status: 'SUCCESS',
//         amount: '0.500000 SUI',
//         recipient: address,
//         time: new Date().toISOString(),
//         executeEpoch: Math.floor(Math.random() * 1000 + 700).toString()
//       };

//       // Save to localStorage
//       const storedTransactions = localStorage.getItem(FAUCET_TRANSACTIONS_KEY);
//       const transactions = storedTransactions ? JSON.parse(storedTransactions) : [];
//       transactions.unshift(newTransaction);
//       localStorage.setItem(FAUCET_TRANSACTIONS_KEY, JSON.stringify(transactions));

//       resolve({
//         status: 'SUCCESS',
//         transactionId
//       });
//     }, 1500);
//   });
// };