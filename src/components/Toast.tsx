import React, { useEffect } from 'react';
import { Check, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type?: 'success' | 'info';
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({
  toast,
  onDismiss,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div className="pointer-events-auto bg-[#1C1917] text-[#FBF9F5] rounded-xl px-4 py-3 shadow-[0_8px_24px_rgba(28,25,23,0.18)] border border-[#38332E] flex items-center space-x-3 text-xs animate-fade-in max-w-sm">
      <div className="w-5 h-5 rounded-full bg-[#38332E] flex items-center justify-center shrink-0">
        {toast.type === 'info' ? (
          <Info className="w-3 h-3 text-[#D8D4C8]" />
        ) : (
          <Check className="w-3 h-3 text-[#D8D4C8] stroke-[2.5]" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-[#FBF9F5]">{toast.title}</div>
        {toast.message && (
          <div className="text-[11px] text-[#A8A29E] mt-0.5 leading-snug">{toast.message}</div>
        )}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="p-1 text-[#A8A29E] hover:text-[#FBF9F5] transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
