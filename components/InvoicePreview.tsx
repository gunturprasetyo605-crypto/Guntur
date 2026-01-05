
import React from 'react';
import { Invoice } from '../types';
import { formatIDR, formatSAR } from '../utils';

interface InvoicePreviewProps {
  invoice: Invoice;
  onBack: () => void;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice, onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-6 flex justify-between items-center no-print">
        <button 
          onClick={onBack}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
        >
          &larr; Kembali
        </button>
        <button 
          onClick={handlePrint}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-bold"
        >
          Cetak / Download PDF
        </button>
      </div>

      <div className="invoice-container bg-white shadow-xl p-10 border border-gray-200">
        {/* Header Section */}
        <div className="flex justify-between items-start mb-8 border-b pb-8">
          <div>
            {invoice.logoUrl ? (
              <img src={invoice.logoUrl} alt="Company Logo" className="h-16 mb-4 object-contain" />
            ) : (
              <div className="h-16 w-16 bg-blue-100 flex items-center justify-center rounded mb-4 font-bold text-blue-600">
                LOGO
              </div>
            )}
            <h2 className="text-2xl font-bold uppercase text-gray-800 tracking-tight">Invoice</h2>
            <p className="text-gray-500 text-sm">#INV-{invoice.id}</p>
          </div>
          <div className="text-right">
            <h3 className="font-bold text-xl text-blue-600">{invoice.companyName}</h3>
            <p className="text-gray-600 text-sm">Tanggal: {new Date(invoice.dateCreated).toLocaleDateString('id-ID')}</p>
            <p className="text-gray-600 text-sm">Periode: {invoice.buyer.period}</p>
          </div>
        </div>

        {/* Buyer Info */}
        <div className="mb-10 grid grid-cols-2 gap-8">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Ditagihkan Kepada:</h4>
            <p className="text-lg font-bold text-gray-800">{invoice.buyer.name}</p>
            <p className="text-gray-600">{invoice.buyer.phone}</p>
          </div>
          <div className="text-right">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Informasi Kurs:</h4>
            <p className="text-sm text-gray-600">Kurs Real saat ini:</p>
            <p className="text-lg font-bold text-gray-800">{formatIDR(invoice.kursReal)}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-y border-gray-200">
                <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase">Item / Layanan</th>
                <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase text-center">Jumlah</th>
                <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase text-right">Harga (SAR)</th>
                <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase text-right">Subtotal (SAR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-4 px-4 text-gray-800 font-medium">{item.name}</td>
                  <td className="py-4 px-4 text-gray-600 text-center">{item.quantity}</td>
                  <td className="py-4 px-4 text-gray-600 text-right">{formatSAR(item.priceSar)}</td>
                  <td className="py-4 px-4 text-gray-800 font-semibold text-right">{formatSAR(item.subtotalSar)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calculation Summary */}
        <div className="flex justify-end mb-16">
          <div className="w-full max-w-xs space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Total SAR:</span>
              <span className="font-semibold">{formatSAR(invoice.totalSar)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Kurs Real:</span>
              <span className="font-semibold">{formatIDR(invoice.kursReal)}</span>
            </div>
            <div className="flex justify-between items-center border-t border-gray-200 pt-3 mt-3">
              <span className="text-lg font-bold text-gray-800">Total Dibayarkan:</span>
              <span className="text-xl font-bold text-blue-600">{formatIDR(invoice.totalIdr)}</span>
            </div>
          </div>
        </div>

        {/* Footer / Signatures */}
        <div className="grid grid-cols-2 gap-20 pt-10">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-16 uppercase tracking-wider font-semibold">Tanda Tangan Penerima</p>
            <div className="border-b-2 border-gray-300 w-48 mx-auto"></div>
            <p className="mt-2 text-gray-800 font-bold">{invoice.buyer.name}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-16 uppercase tracking-wider font-semibold">Pihak Perusahaan</p>
            <div className="border-b-2 border-gray-300 w-48 mx-auto"></div>
            <p className="mt-2 text-gray-800 font-bold">{invoice.companyName}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;
