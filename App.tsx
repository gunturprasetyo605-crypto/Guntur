
import React, { useState, useEffect } from 'react';
import { ViewState, Invoice } from './types';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import InvoiceHistory from './components/InvoiceHistory';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('FORM');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activeInvoice, setActiveInvoice] = useState<Invoice | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('invoice_history');
    if (saved) {
      try {
        setInvoices(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse invoices", e);
      }
    }
  }, []);

  // Save to localStorage whenever invoices change
  useEffect(() => {
    localStorage.setItem('invoice_history', JSON.stringify(invoices));
  }, [invoices]);

  const handleSaveInvoice = (invoice: Invoice) => {
    setInvoices([invoice, ...invoices]);
    setActiveInvoice(invoice);
    setView('PREVIEW');
  };

  const handleSelectInvoice = (invoice: Invoice) => {
    setActiveInvoice(invoice);
    setView('PREVIEW');
  };

  const handleDeleteInvoice = (id: string) => {
    if (window.confirm('Hapus invoice ini dari riwayat?')) {
      setInvoices(invoices.filter(inv => inv.id !== id));
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 no-print shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('FORM')}>
            <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl">IG</div>
            <h1 className="text-xl font-bold text-gray-800 hidden sm:block">InvoiceGenerator</h1>
          </div>
          
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setView('FORM')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                view === 'FORM' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Buat Baru
            </button>
            <button
              onClick={() => setView('HISTORY')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${
                view === 'HISTORY' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Riwayat
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Areas */}
      <main className="mt-4">
        {view === 'FORM' && (
          <InvoiceForm onSave={handleSaveInvoice} />
        )}

        {view === 'PREVIEW' && activeInvoice && (
          <InvoicePreview 
            invoice={activeInvoice} 
            onBack={() => setView(invoices.some(i => i.id === activeInvoice.id) ? 'HISTORY' : 'FORM')} 
          />
        )}

        {view === 'HISTORY' && (
          <InvoiceHistory 
            invoices={invoices} 
            onSelect={handleSelectInvoice}
            onDelete={handleDeleteInvoice}
          />
        )}
      </main>

      {/* Sticky Mobile Create Button */}
      {view !== 'FORM' && view !== 'PREVIEW' && (
        <button
          onClick={() => setView('FORM')}
          className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center text-3xl font-bold no-print hover:scale-110 transition active:scale-95"
          title="Buat Invoice Baru"
        >
          +
        </button>
      )}
    </div>
  );
};

export default App;
