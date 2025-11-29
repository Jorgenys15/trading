import React, { useEffect, useState } from 'react';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db, appId } from '../services/firebase';
import { TradeHistoryItem } from '../types';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { History, TrendingUp, ArrowRight } from 'lucide-react';

interface HistoryProps {
  userId: string | null;
}

export const HistoryView: React.FC<HistoryProps> = ({ userId }) => {
  const [history, setHistory] = useState<TradeHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    // Path: /artifacts/{appId}/users/{userId}/tradeHistory
    const ref = collection(db, `artifacts/${appId}/users/${userId}/tradeHistory`);
    // Note: orderBy requires an index in Firestore. If it fails, use basic query and sort client-side.
    const q = query(ref); 

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: TradeHistoryItem[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as TradeHistoryItem);
      });
      
      // Client-side sort to avoid index requirement issues in this demo environment
      items.sort((a, b) => {
        const dateA = a.timestamp?.seconds || 0;
        const dateB = b.timestamp?.seconds || 0;
        return dateB - dateA;
      });

      setHistory(items);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching history:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <LoadingSpinner text="Loading your trading journal..." />
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500 animate-fadeIn">
        <div className="w-16 h-16 bg-[#141425] rounded-full flex items-center justify-center mb-4 border border-[#2d2d44]">
          <History size={32} />
        </div>
        <h3 className="text-xl font-semibold text-gray-300 mb-2">No History Yet</h3>
        <p>Use the Analyzer to save your first trade setup.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto animate-fadeIn">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <History className="text-purple-400" />
        Trading History
      </h2>
      
      <div className="space-y-4">
        {history.map((item) => (
          <HistoryItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

const HistoryItemCard: React.FC<{ item: TradeHistoryItem }> = ({ item }) => {
  const date = item.timestamp?.toDate ? item.timestamp.toDate() : new Date();
  const formattedDate = new Intl.DateTimeFormat('en-US', { 
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
  }).format(date);

  return (
    <div className="bg-[#141425] border border-[#2d2d44] hover:border-purple-500/50 transition-colors rounded-xl p-5 shadow-lg group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-xl font-bold text-white">{item.asset}</h3>
            <span className={`text-xs px-2 py-0.5 rounded border ${
              item.confidence.toLowerCase().includes('high') ? 'text-green-400 border-green-500/30 bg-green-500/10' : 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10'
            }`}>
              {item.confidence}
            </span>
          </div>
          <span className="text-xs text-gray-500 font-mono">{formattedDate}</span>
        </div>
        
        <div className="flex gap-3 text-sm md:text-right">
          <div className="px-3 py-1.5 bg-[#1c1c2e] rounded-lg border border-[#2d2d44]">
            <span className="text-gray-500 text-xs block">Entry</span>
            <span className="text-blue-400 font-medium">{item.entry}</span>
          </div>
          <div className="px-3 py-1.5 bg-[#1c1c2e] rounded-lg border border-[#2d2d44]">
            <span className="text-gray-500 text-xs block">TP 1</span>
            <span className="text-emerald-400 font-medium">{item.takeProfit1}</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="text-gray-400 text-sm line-clamp-2 group-hover:line-clamp-none transition-all duration-200">
          <span className="text-purple-400 font-medium mr-2">Strategy:</span>
          {item.strategy}
        </div>
      </div>
    </div>
  );
};