import { Timestamp } from 'firebase/firestore';

export interface AnalysisResult {
  isChart: boolean;
  asset: string;
  action: 'BUY' | 'SELL' | 'WAIT';
  entry: number;
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number;
  strategy: string;
  confidence: string;
}

export interface TradeHistoryItem extends AnalysisResult {
  id: string;
  timestamp: Timestamp;
  imageUrl?: string;
}

export type ViewState = 'dashboard' | 'analyzer' | 'history' | 'settings';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
}

declare global {
  interface Window {
    __app_id?: string;
    __firebase_config?: string;
    __initial_auth_token?: string;
  }
}