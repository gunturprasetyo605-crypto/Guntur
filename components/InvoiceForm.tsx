
import React, { useState, useEffect } from 'react';
import { Invoice, LineItem, BuyerData } from '../types';
import { generateId, formatIDR, formatSAR } from '../utils';

interface InvoiceFormProps {
  onSave: (invoice: Invoice) => void;
}

const InvoiceForm: React.FC<InvoiceFormProps> = ({ onSave }) => {
  const [companyName, setCompanyName] = useState('PT. GLOBAL BERKAH');
  const [logoUrl, setLogoUrl] = useState('');
  const [buyer, setBuyer] = useState<BuyerData>({
    name: '',
    phone: '',
    period: ''
  });
  const [kursReal, setKursReal] = useState<number>(4200);
  const [items, setItems] = useState<LineItem[]>([
    { id: generateId(), name: '', quantity: 1, priceSar: 0, subtotalSar: 0 }
  ]);

  const [totalSar, setTotalSar] = useState(0);
  const [totalIdr, setTotalIdr] = useState(0);

  useEffect(() => {
    const sar = items.reduce((sum, item) => sum + item.subtotalSar, 0);
    setTotalSar(sar);
    setTotalIdr(sar * kursReal);
  }, [items, kursReal]);

  const handleBuyerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBuyer(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index: number, field: keyof LineItem, value: any) => {
    const newItems = [...items];
    const item = newItems[index];
    
    if (field === 'quantity' || field === 'priceSar') {
      const numValue = parseFloat(value) || 0;
      item[field] = numValue as any;
      item.subtotalSar = item.quantity * item.priceSar;
    } else {
      (item[field] as any) = value;
    }
    
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { id: generateId(), name: '', quantity: 1, priceSar: 0, subtotalSar: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyer.name || !buyer.period) {
      alert('Mohon lengkapi data pembeli dan periode.');
      return;
    }

    const invoice: Invoice = {
      id: generateId(),
      buyer,
      kursReal,
      items,
      totalSar,
      totalIdr,
      dateCreated: new Date().toISOString(),
      companyName,
      logoUrl
    };

    onSave(invoice);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="bg-blue-600 p-6 text-white">
          <h2 className="text-2xl font-bold">Admin - Input Data Invoice</h2>
          <p className="opacity-80">Masukkan rincian transaksi untuk mencetak slip pengeluaran.</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Section: Company Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-gray-100">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Nama Perusahaan</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Contoh: PT. Global Berkah"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Logo Perusahaan (Opsional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
          </div>

          {/* Section: Buyer Data */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1">
              <label className="block text-sm font-bold text-gray-700 mb-2">Nama Pembeli</label>
              <input
                type="text"
                name="name"
                value={buyer.name}
                onChange={handleBuyerChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Nama Lengkap"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Nomor HP</label>
              <input
                type="text"
                name="phone"
                value={buyer.phone}
                onChange={handleBuyerChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="0812..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Periode Pembelian</label>
              <input
                type="text"
                name="period"
                value={buyer.period}
                onChange={handleBuyerChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Contoh: Juli 2024"
              />
            </div>
          </div>

          {/* Section: Currency */}
          <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
            <div className="flex-1 max-w-xs">
              <label className="block text-sm font-bold text-gray-700 mb-2">Kurs Real (SAR ke IDR)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">Rp.</span>
                <input
                  type="number"
                  value={kursReal}
                  onChange={(e) => setKursReal(parseFloat(e.target.value) || 0)}
                  className="w-full pl-10 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold"
                />
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Nilai Konversi Terkini</p>
              <p className="text-xl font-bold text-gray-800">1 SAR = {formatIDR(kursReal)}</p>
            </div>
          </div>

          {/* Section: Items List */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">Daftar Item / Transaksi</h3>
              <button
                type="button"
                onClick={addItem}
                className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1"
              >
                <span className="text-xl">+</span> Tambah Item
              </button>
            </div>
            
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                  <div className="md:col-span-5">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Jenis Item</label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                      placeholder="Contoh: Paket Umroh"
                      className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Jumlah</label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Harga (SAR)</label>
                    <input
                      type="number"
                      value={item.priceSar}
                      onChange={(e) => handleItemChange(index, 'priceSar', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Subtotal (SAR)</label>
                    <div className="p-2 font-bold text-gray-700 bg-gray-50 rounded-lg">
                      {formatSAR(item.subtotalSar)}
                    </div>
                  </div>
                  <div className="md:col-span-1">
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="w-full p-2 text-red-400 hover:text-red-600 transition"
                      title="Hapus"
                    >
                      &times;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Totals */}
          <div className="border-t pt-8">
            <div className="flex flex-col md:flex-row justify-end gap-4 md:gap-12">
              <div className="text-right">
                <p className="text-gray-500 text-sm uppercase font-bold tracking-wider">Total (SAR)</p>
                <p className="text-2xl font-bold text-gray-800">{formatSAR(totalSar)}</p>
              </div>
              <div className="text-right">
                <p className="text-blue-500 text-sm uppercase font-bold tracking-wider">Total Pembayaran Diterima (Rp)</p>
                <p className="text-3xl font-bold text-blue-600">{formatIDR(totalIdr)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-50 border-t border-gray-100 flex justify-end gap-4">
          <button
            type="submit"
            className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition active:scale-95"
          >
            Generate & Pratinjau Invoice
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvoiceForm;
