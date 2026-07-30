"use client";

import React from "react";
import { DollarSign, FileText, CheckCircle2, Clock, Plus } from "lucide-react";
import { Agency } from "@/types";

interface FinanceViewProps {
  currentAgency: Agency;
}

export const FinanceView: React.FC<FinanceViewProps> = ({ currentAgency }) => {
  const isAlpha = currentAgency.id === "11111111-1111-1111-1111-111111111111";

  const invoices = isAlpha
    ? [
        { id: "INV-2026-001", client: "Acme E-Commerce", amount: 15000, tax: 2100, status: "PAID", dueDate: "2026-07-15" },
        { id: "INV-2026-002", client: "Luxuria Perfumes", amount: 20000, tax: 2800, status: "OVERDUE", dueDate: "2026-07-25" },
      ]
    : [
        { id: "INV-VRTX-101", client: "Fintech Dynamics", amount: 30000, tax: 0, status: "PAID", dueDate: "2026-07-10" },
      ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
        <div>
          <h2 className="text-base font-semibold text-zinc-100 tracking-tight">Finance & Invoicing</h2>
          <p className="text-xs text-zinc-500 font-normal mt-0.5">Automated billing, Stripe/Paymob payment sync & tax compliance</p>
        </div>
        <button className="bg-white hover:bg-zinc-200 text-black text-xs font-medium px-3.5 py-1.5 rounded flex items-center gap-1.5 transition-colors shadow-sm">
          <Plus className="w-3.5 h-3.5" />
          <span>Create Invoice</span>
        </button>
      </div>

      {/* Finance Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="saas-card p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
            <span>Collected Revenue</span>
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-bold font-mono text-zinc-100">${isAlpha ? "15,000.00" : "30,000.00"}</div>
        </div>
        <div className="saas-card p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
            <span>Outstanding Invoices</span>
            <Clock className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-bold font-mono text-zinc-100">${isAlpha ? "20,000.00" : "$0.00"}</div>
        </div>
        <div className="saas-card p-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2">
            <span>Payment Gateways</span>
            <FileText className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-xs font-mono text-zinc-300 mt-1">Stripe • Paymob Active</div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="saas-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold text-zinc-100">Invoice Ledger ({invoices.length})</h3>
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
              <th className="pb-2.5 pl-2">Invoice #</th>
              <th className="pb-2.5">Client</th>
              <th className="pb-2.5">Amount</th>
              <th className="pb-2.5">Tax (14%)</th>
              <th className="pb-2.5">Due Date</th>
              <th className="pb-2.5 pr-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="py-3 pl-2 font-mono text-zinc-200 font-semibold">{inv.id}</td>
                <td className="py-3 text-zinc-300 font-normal">{inv.client}</td>
                <td className="py-3 font-mono text-zinc-100 font-bold">${inv.amount.toLocaleString()}.00</td>
                <td className="py-3 font-mono text-zinc-500">${inv.tax.toLocaleString()}.00</td>
                <td className="py-3 font-mono text-zinc-400 text-[11px]">{inv.dueDate}</td>
                <td className="py-3 pr-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono ${
                      inv.status === "PAID"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}
                  >
                    {inv.status === "PAID" ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
