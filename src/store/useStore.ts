import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Bet {
  id: string;
  game: string;
  numbers?: number[];
  amount: number;
  date: string;
  status: 'AGUARDANDO' | 'GANHO' | 'PERDIDO';
  prize?: number;
}

interface LoteriasState {
  balance: number;
  bets: Bet[];
  addFunds: (amount: number) => void;
  placeBet: (bet: Omit<Bet, 'id' | 'date' | 'status'>) => boolean;
  updateBetStatus: (id: string, status: 'GANHO' | 'PERDIDO', prize?: number) => void;
}

export const useStore = create<LoteriasState>()(
  persist(
    (set, get) => ({
      balance: 1250.00,
      bets: [
        {
          id: 'mock-1',
          game: 'Mega-Sena #2664',
          amount: 5,
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'GANHO',
          prize: 450.00
        },
        {
          id: 'mock-2',
          game: 'Bingo Premium',
          amount: 25,
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'PERDIDO'
        },
        {
          id: 'mock-3',
          game: 'Lotofácil #3012',
          amount: 10,
          date: new Date().toISOString(),
          status: 'AGUARDANDO'
        }
      ],
      addFunds: (amount) => set((state) => ({ balance: state.balance + amount })),
      placeBet: (betData) => {
        const state = get();
        if (state.balance < betData.amount) {
          return false; // Insufficient funds
        }
        
        const newBet: Bet = {
          ...betData,
          id: Math.random().toString(36).substring(2, 9),
          date: new Date().toISOString(),
          status: 'AGUARDANDO'
        };

        set((state) => ({
          balance: state.balance - betData.amount,
          bets: [newBet, ...state.bets]
        }));
        
        return true;
      },
      updateBetStatus: (id, status, prize) => set((state) => ({
        bets: state.bets.map(bet => 
          bet.id === id 
            ? { ...bet, status, prize: prize ?? bet.prize } 
            : bet
        ),
        balance: status === 'GANHO' && prize ? state.balance + prize : state.balance
      }))
    }),
    {
      name: 'loterias-state', // name of the item in the storage (must be unique)
    }
  )
);
