
import React from 'react';
import { Invoice } from '../types';
import { formatIDR, formatSAR } from '../utils';

interface InvoiceHistoryProps {
  invoices: Invoice[];
  onSelect: (invoice: Invoice) => void;
  onDelete: (id: string) => void;
}

const InvoiceHistory: React.FC<InvoiceHistoryProps> = ({ invoices, onSelect, onDelete }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Riwayat Invoice</h2>
      </div>

      {invoices.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-gray-100">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Belum ada riwayat</h3>
          <p className="text-gray-500">Semua invoice yang Anda buat akan muncul di sini.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {invoices.map((inv) => (
            <div 
              key={inv.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded">INV-{inv.id}</span>
                  <span className="text-xs text-gray-400">{new Date(inv.dateCreated).toLocaleDateString()}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800">{inv.buyer.name}</h3>
                <p className="text-sm text-gray-500">{inv.buyer.period}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-xs text-gray-400 uppercase font-bold">Total Dibayar</p>
                <p className="text-xl font-bold text-blue-600">{formatIDR(inv.totalIdr)}</p>
                <p className="text-xs text-gray-500">{formatSAR(inv.totalSar)} (Kurs: {formatIDR(inv.kursReal)})</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => onSelect(inv)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200 transition"
                >
                  Lihat / Cetak
                </button>
                <button 
                  onClick={() => onDelete(inv.id)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  &times;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InvoiceHistory;
