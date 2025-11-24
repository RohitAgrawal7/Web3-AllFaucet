import apiClient from './client';

export type Transaction = {
  id: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  amount: string;
  recipient: string;
  time: string;
  executeEpoch: number;
};

export async function getTransactions(): Promise<Transaction[]> {
  const response = await apiClient.get('/transactions');
  return response.data;
}

export async function postFaucetRequest(address: string): Promise<void> {
  await apiClient.post('/faucet', { address });
};