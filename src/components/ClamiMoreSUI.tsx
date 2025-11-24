import { useState, useCallback, useEffect } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import {Mail} from '../Icons/Mail';
import { Telegram } from '../Icons/Telegram';
import { getIcon } from '../Icons/Icons';
import { cards } from '../data';
import type { CardData } from '../data';
import { StakingModal } from './StakingModal';
import { useNetwork } from '../context/NetworkContext';

// Icons implementation

// Mock Staking Modal
// ClaimTab Component
interface ClaimTabProps {
  walletAddress: string | null;
  onConnectWallet: () => void;
  suiBalance?: number;
}

export const ClaimTab = ({ 
  walletAddress, 
  onConnectWallet,
  suiBalance = 0 
}: ClaimTabProps) => {
  const [openCard, setOpenCard] = useState<string | null>(null);
  const [isStakingModalOpen, setIsStakingModalOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [localBalance, setLocalBalance] = useState(suiBalance);

  // Sync with localStorage
  useEffect(() => {
    const storedBalance = localStorage.getItem('suiBalance');
    if (storedBalance) {
      setLocalBalance(parseFloat(storedBalance));
    } else {
      localStorage.setItem('suiBalance', suiBalance.toString());
      setLocalBalance(suiBalance);
    }
  }, [suiBalance]);

  const toggleCard = useCallback((id: string) => {
    setOpenCard(prev => prev === id ? null : id);
  }, []);

  const handleStake = useCallback((cardId: string) => {
    if (!walletAddress) {
      alert('Please connect your wallet first');
      onConnectWallet();
      return;
    }
    setSelectedCardId(cardId);
    setIsStakingModalOpen(true);
  }, [walletAddress, onConnectWallet]);

  const handleClaim = useCallback((cardId: string) => {
    console.log(`Claiming for card ${cardId}`);
    // Simulate claim functionality
    if (cardId === 'nft-card') {
      alert('NFT pack claimed successfully! Check your wallet.');
    }
  }, []);

  const renderCardActions = useCallback((card: CardData) => {
    switch (card.cardType) {
      case 'stake':
        return (
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button
              className="flex-1 rounded-lg bg-blue-600 py-3 text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => handleStake(card.id)}
              // disabled={!walletAddress}
            >
              Stake SUI
            </button>
            <button
              className="flex-1 rounded-lg bg-gray-600 py-3 text-white transition-all hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => handleClaim(card.id)}
              // disabled={!walletAddress}
            >
              Claim SUI
            </button>
          </div>
        );
      case 'nft':
        return (
          <button
            className="w-full rounded-lg bg-blue-600 py-3 text-white transition-all hover:bg-blue-700"
            onClick={onConnectWallet}
          >
            {card.buttonText || 'Connect Wallet'}
          </button>
        );
      case 'builder':
        return (
          <a
            href={card.telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full rounded-lg bg-blue-600 py-3 text-center text-white transition-all hover:bg-blue-700"
          >
            <span className="flex items-center justify-center gap-2">
              <Telegram className="h-5 w-5" />
              Join Telegram
            </span>
          </a>
        );
      case 'bug':
        return (
          <a
            href={`mailto:${card.reportEmail}`}
            className="inline-block w-full rounded-lg bg-blue-600 py-3 text-center text-white transition-all hover:bg-blue-700"
          >
            <div className="flex items-center justify-center gap-2">
              <Mail className="h-5 w-5" />
              Send Report
            </div>
          </a>
        );
      default:
        return null;
    }
  }, [handleStake, handleClaim, walletAddress, onConnectWallet]);

  return (
    <div className="mx-auto w-full space-y-6">
       <form className="p-2 rounded-lg shadow text-black dark:text-white">
      <h2 className="text-2xl font-semibold mb-4">Claim More testnet SUI</h2>
      <p className="mb-4 dark:text-gray-300 text-gray-600">Complete tasks below to claim more testnet SUI</p>
      </form>
      {cards.map((card) => (
        <div
          key={card.id}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
        >
          <button
            onClick={() => toggleCard(card.id)}
            className="flex w-full items-center justify-between p-4 text-left transition-all"
            aria-expanded={openCard === card.id}
          >
            <div className="flex items-center">
              {getIcon(card.icon)}
              <span className="ml-3 text-base font-medium text-gray-900 dark:text-gray-100 sm:text-lg">
                {card.title}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-800 dark:bg-orange-800/30 dark:text-orange-200">
                {card.reward}
              </span>
              <ChevronDownIcon
                className={`h-5 w-5 text-gray-500 transition-transform ${openCard === card.id ? 'rotate-180' : ''}`}
              />
            </div>
          </button>

          {openCard === card.id && (
            <div className="border-t border-gray-200 p-6 dark:border-gray-700">
              <p className="mb-4 text-gray-600 dark:text-gray-300">{card.description}</p>

              {card.status && (
                <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {card.status.map((stat, index) => {
                    const colorMap: Record<string, string> = {
                      green: 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300',
                      yellow: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300',
                      blue: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
                      red: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300',
                      gray: 'bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
                    };
                    
                    const colorClass = colorMap[stat.color] || colorMap.gray;
                    
                    return (
                      <div
                        key={index}
                        className={`rounded-lg p-4 ${colorClass}`}
                      >
                        <p className="text-sm font-medium">{stat.label}</p>
                        <p className="text-xl font-bold">{stat.value}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {renderCardActions(card)}
            </div>
          )}
        </div>
      ))}

      <StakingModal
        open={isStakingModalOpen}
        onOpenChange={setIsStakingModalOpen}
        walletAddress={walletAddress}
        suiBalance={localBalance}
      />
    </div>
  );
};

// Main App Component
export default ClaimTab;