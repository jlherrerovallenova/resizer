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
    <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-2 pointer-events-none">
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
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div className="pointer-events-auto bg-gray-900 text-white rounded-lg px-3.5 py-2.5 shadow-lg border border-gray-800 flex items-center gap-2.5 text-xs animate-fade-in max-w-sm">
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
          toast.type === 'info' ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'
        }`}
      >
        {toast.type === 'info' ? (
          <Info className="w-3 h-3" />
        ) : (
          <Check className="w-3 h-3 stroke-[2.5]" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-white">{toast.title}</div>
        {toast.message && (
          <div className="text-[11px] text-gray-400 mt-0.5 leading-snug">{toast.message}</div>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="p-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
