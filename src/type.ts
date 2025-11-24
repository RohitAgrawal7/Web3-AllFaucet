// types.ts
export interface AccordionItem {
    id: string;
    title: string;
    icon: string;
    reward: string;
    rewardType: 'fixed' | 'variable';
  }

export interface CardData {
    id: string;
    title: string;
    icon: string;
    reward: string;
    description: string;
    status: {
      label: string;
      value: string;
      color: string;
    }[];
    buttonText: string;
  }
  
  export interface Transaction {
    id: string;
    status: 'SUCCESS' | 'PENDING' | 'FAILED';
    amount: string;
    recipient: string;
    time: string;
    executeEpoch: string;
  }