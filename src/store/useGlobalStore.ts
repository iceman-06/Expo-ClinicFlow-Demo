import { UserAccount } from '@/types/account.types';
import { getTheme } from '@/utils/themes';
import { create } from 'zustand';

interface AccountState {
  data: UserAccount;
  updateData: (partial: Partial<UserAccount>) => void;
}

export const useAccoutStore = create<AccountState>((set) => ({
  data: {
    name: [''],
    dob: {
      day: 1,
      month: 1,
      year: 1,
    },
    address: '',
    phone: {
      calling: 0,
      area: 0,
      prefix: 0,
      line: 0,
    },
    email: '',
    password: '',
    role: 0,
    theme: getTheme(0),
  },

  updateData: (partial) =>
    set((state) => ({
      data: { ...state.data, ...partial },
    })),
}));