export type Screen = 'dashboard' | 'users' | 'finance' | 'wallet' | 'analytics' | 'bookings' | 'partners' | 'referrals' | 'settings' | 'notifications';

export interface Transaction {
  id: string;
  user: {
    name: string;
    email: string;
    initials: string;
    avatar?: string;
  };
  amount: number;
  status: 'paid' | 'pending' | 'refunded' | 'waiting';
  date: string;
  service?: string;
  installment?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'individual' | 'group';
  totalSpent: number;
  bookings: number;
  walletBalance: number;
  registrationDate: string;
  status: 'active' | 'passive';
  avatar?: string;
}

export interface BankPerformance {
  name: string;
  approvalRate: number;
  color: string;
  logoText: string;
}

export interface SavingGoal {
  id: string;
  title: string;
  user: string;
  target: number;
  current: number;
  type: 'honeymoon' | 'luxury' | 'romantic' | 'adventure';
  status: 'near' | 'high' | 'critical' | 'new';
}
