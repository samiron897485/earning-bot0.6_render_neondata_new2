export interface AdminConfig {
  minWithdraw: number;
  coinToMoneyRate: number;
  taskDuration: number;
  taskExpiry: number;
  referralEnabled: boolean;
  referralBonus: number;
  perTaskCommission: number;
  lifetimeCommission: boolean;
  supportLink: string;
  defaultLanguage: "en" | "bn";
  withdrawOptions: number[];
  withdrawCooldownHours: number;
  couponLink: string;
  referralTaskRequirement: number;
  policy: string;
}

export interface Task {
  id: string;
  link: string;
  createdAt: Date;
  expiresAt: Date;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  whatsapp: string;
  accountName: string;
  qrFileId: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Date;
}

export interface EarningHistoryEntry {
  amount: number;
  reason: string;
  date: Date;
}

export interface UserData {
  coins: number;
  completedTasks: string[];
  skippedTasks: string[];
  currentTaskIndex: number;
  language: "bn" | "en";
  whatsapp?: string;
  accountName?: string;
  qrFileId?: string;
  lastMessageId?: number;
  referralCode: string;
  referredBy?: string;
  referralEarnings: number;
  totalReferrals: number;
  isBanned?: boolean;
  banReason?: string;
  joinDate: Date;
  lastWithdrawalAt?: number;
  earningHistory: EarningHistoryEntry[];
  referralBonusPaid?: boolean;
  deviceId?: string;
  riskScore?: number;
  cooldownUntil?: number;
  lastAlertSentAt?: number;
  lastActive?: number;
}

export interface CouponCode {
  code: string;
  maxUsers: number;
  usedCount: number;
  rewardCoins: number;
  usedBy: string[];
  createdAt: Date;
}

export interface SpamFlag {
  userId: string;
  types: string[];
  reasons: string[];
  detectedAt: Date;
  flagCount: number;
}

export type WithdrawStep = "amount" | "whatsapp" | "name" | "qr";
export type WalletStep = "userId" | "amount" | "reason";
export type BanStep = "userId" | "confirm";
export type CouponAdminStep = "code" | "maxUsers" | "coins";
