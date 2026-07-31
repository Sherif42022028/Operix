"use client";

import React, { useEffect } from "react";
import { CheckCircle2, Info, AlertTriangle, AlertCircle, X } from "lucide-react";

export interface ToastItem {
  id: string;
  message: string;
  type?: "success" | "info" | "warning" | "error";
  duration?: number;
}

interface ToastProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed bottom-5 right-5 z-[99999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastCard: React.FC<{ toast: ToastItem; onDismiss: (id: string) => void }> = ({
  toast,
  onDismiss,
}) => {
  const { id, message, type = "info", duration = 3500 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(id);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />;
      case "error":
        return <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />;
      case "info":
      default:
        return <Info className="w-4 h-4 text-blue-400 shrink-0" />;
    }
  };

  const getBorder = () => {
    switch (type) {
      case "success":
        return "border-emerald-500/30";
      case "warning":
        return "border-amber-500/30";
      case "error":
        return "border-rose-500/30";
      case "info":
      default:
        return "border-blue-500/30";
    }
  };

  return (
    <div
      className={`pointer-events-auto bg-[#121215] border ${getBorder()} rounded-lg p-3 shadow-2xl flex items-center justify-between gap-3 text-xs text-zinc-100 transition-all duration-300 transform translate-y-0 animate-in fade-in slide-in-from-bottom-3 font-sans`}
    >
      <div className="flex items-center gap-2.5">
        {getIcon()}
        <span className="font-medium text-zinc-200 text-[12px] leading-snug">{message}</span>
      </div>
      <button
        onClick={() => onDismiss(id)}
        className="text-zinc-500 hover:text-zinc-300 p-0.5 rounded transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
