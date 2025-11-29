import React, { useState } from 'react';
import { Trash2, User, ShieldAlert } from 'lucide-react';
import { collection, getDocs, deleteDoc } from 'firebase/firestore';
import { db, appId } from '../services/firebase';
import { Modal } from './ui/Modal';

interface SettingsProps {
  userId: string | null;
}

export const Settings: React.FC<SettingsProps> = ({ userId }) => {
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState<{type: 'success'|'error', text: string} | null>(null);

  const handleClearHistory = async () => {
    if (!userId) {
      setMessage({ type: 'error', text: "Not connected to database (Demo Mode)." });
      setShowModal(false);
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    setIsDeleting(true);
    try {
      const ref = collection(db, `artifacts/${appId}/users/${userId}/tradeHistory`);
      const snapshot = await getDocs(ref);
      
      const promises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(promises);
      
      setMessage({ type: 'success', text: "History cleared successfully." });
    } catch (error) {
      console.error("Error clearing history:", error);
      setMessage({ type: 'error', text: "Failed to clear history." });
    } finally {
      setIsDeleting(false);
      setShowModal(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fadeIn">
      <h2 className="text-2xl font-bold text-white mb-8">Settings</h2>

      {/* User Info */}
      <div className="bg-[#141425] rounded-xl border border-[#2d2d44] overflow-hidden mb-8">
        <div className="p-6 border-b border-[#2d2d44]">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <User size={20} className="text-purple-400" />
            Account Information
          </h3>
        </div>
        <div className="p-6">
          <label className="block text-sm text-gray-500 mb-2">User ID</label>
          <div className="bg-[#0c0c16] p-3 rounded-lg border border-[#2d2d44] text-sm font-mono text-gray-300 break-all">
            {userId || "Not connected (Demo Mode)"}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            This ID is used to sync your history across this session.
          </p>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-[#141425] rounded-xl border border-red-900/30 overflow-hidden">
        <div className="p-6 border-b border-red-900/20 bg-red-900/10">
          <h3 className="text-lg font-semibold text-red-400 flex items-center gap-2">
            <ShieldAlert size={20} />
            Danger Zone
          </h3>
        </div>
        <div className="p-6">
          <h4 className="text-white font-medium mb-2">Delete Trade History</h4>
          <p className="text-gray-400 text-sm mb-6">
            Permanently remove all your analyzed charts and saved strategies. This action cannot be undone.
          </p>
          
          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2.5 bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-900/50 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2"
          >
            <Trash2 size={16} />
            Clear All History
          </button>

          {message && (
            <p className={`mt-4 text-sm ${message.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {message.text}
            </p>
          )}
        </div>
      </div>

      {showModal && (
        <Modal
          title="Are you absolutely sure?"
          message="This will permanently delete your entire trading analysis history. You cannot recover this data."
          confirmText="Yes, Delete Everything"
          onConfirm={handleClearHistory}
          onCancel={() => setShowModal(false)}
          isLoading={isDeleting}
        />
      )}
    </div>
  );
};