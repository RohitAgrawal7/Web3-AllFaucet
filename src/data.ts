
 export interface StatusItem {
    label: string;
    value: string;
    color: string;
  }
  
  export interface CardData {
    id: string;
    title: string;
    reward: string;
    description: string;
      icon: string;
    rewardType: 'fixed' | 'variable';
    stakeData?: {
      active: string;
      pending: string;
      claimable: string;
    };
    cardType: 'stake' | 'nft' | 'builder' | 'bug';
    status?: StatusItem[];
    telegramLink?: string;
    reportEmail?: string;
    buttonText?: string;
  }
  
  export const cards: CardData[] = [
  
  {
        id: '1',
        title: 'Stake SUI to Validator',
        icon: 'coins',
        reward: '10 SUI',
        rewardType: 'fixed',
        description: 'Stake SUI tokens to a validator (n1stake only) on mainnet...',
        cardType: 'stake',
        stakeData: {
          active: '0 SUI',
          pending: '0 SUI',
          claimable: '0 testnet SUI',
        },
        status: [
              { label: 'APR', value: '6.82%', color: 'green' },
              { label: 'Total Staked', value: '1,240 SUI', color: 'blue' },
              { label: 'Est. Rewards', value: '4.2 SUI/month', color: 'yellow' }
            ]
      },
      {
        id: '2',
        title: 'Stake SUI to Operator',
        icon: 'coins',
        reward: '10 SUI',
        rewardType: 'fixed',
        description: 'Stake SUI tokens to a validator (n1stake only) on mainnet...',
        cardType: 'stake',
        stakeData: {
          active: '0 SUI',
          pending: '0 SUI',
          claimable: '0 testnet SUI',
        },
        status: [
                    { label: 'APR', value: '6.82%', color: 'green' },
                    { label: 'Total Staked', value: '1,240 SUI', color: 'blue' },
                    { label: 'Est. Rewards', value: '4.2 SUI/month', color: 'yellow' }
                  ]
      },
      {
        id: '3',
        title: 'Proof of Hold n1stake Pass NFT',
        icon: 'square-square',
        reward: '3 SUI',
        rewardType: 'fixed',
        description: 'Hold the n1stake Pass NFT in your wallet...',
        cardType: 'nft',
        buttonText: 'Connect Wallet',
      },
      {
        id: '4',
        title: 'Proof of Builder',
        icon: 'hammer',
        reward: '15 SUI',
        rewardType: 'fixed',
        description: 'Join our builder community on Telegram...',
        cardType: 'builder',
        telegramLink: 'https://t.me/+AYVmBsDUnZk0ZDBl',
      },
      {
        id: '5',
        title: 'Find a Bug',
        icon: 'bug',
        reward: 'variable',
        rewardType: 'variable',
        description: 'Found a bug? Report it to us...',
        cardType: 'bug',
        reportEmail: 'mailto:admin@adtoken.co',
      },
    ];
    