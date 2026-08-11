import React, { useState } from 'react';
import { CreditCard, Download, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Billing = () => {
  const [loading, setLoading] = useState(false);

  const handleDownload = (id) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Invoice ${id} downloaded successfully!`);
    }, 800);
  };

  const invoices = [
    { id: 'INV-2024-001', date: 'Oct 01, 2024', amount: '₹999.00', status: 'Paid' },
    { id: 'INV-2024-002', date: 'Sep 01, 2024', amount: '₹999.00', status: 'Paid' },
    { id: 'INV-2024-003', date: 'Aug 01, 2024', amount: '₹999.00', status: 'Paid' },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Billing & Subscription</h1>
          <p className="text-gray-500 mt-1">Manage your billing details and download past invoices.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Plan & Payment Method */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Current Plan */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-teal-500 to-emerald-500 p-6 text-white">
              <h2 className="text-lg font-semibold mb-1">Professional Plan</h2>
              <div className="flex items-end gap-1">
                <span className="text-3xl font-bold">₹999</span>
                <span className="text-teal-100 mb-1">/ month</span>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-emerald-500" />
                  Unlimited Products
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-emerald-500" />
                  Advanced Analytics
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-emerald-500" />
                  Priority Support
                </li>
              </ul>
              <button 
                onClick={() => toast('Upgrade portal coming soon!', { icon: '🚀' })}
                className="w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-800 font-medium rounded-lg transition-colors border border-gray-200"
              >
                Change Plan
              </button>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CreditCard size={20} className="text-gray-500" />
              Payment Method
            </h2>
            <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg mb-4">
              <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center font-bold text-blue-800 text-xs tracking-wider">
                VISA
              </div>
              <div>
                <p className="font-medium text-gray-800">Visa ending in 4242</p>
                <p className="text-xs text-gray-500">Expires 12/26</p>
              </div>
            </div>
            <button 
              onClick={() => toast.success('Payment method update link sent to your email.')}
              className="text-sm text-teal-600 font-medium hover:text-teal-700 flex items-center gap-1"
            >
              Update Payment Method <ExternalLink size={14} />
            </button>
          </div>

        </div>

        {/* Right Column: Invoice History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Calendar size={20} className="text-gray-500" />
                Invoice History
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Invoice ID</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-sm font-medium text-gray-800">{inv.id}</td>
                      <td className="p-4 text-sm text-gray-600">{inv.date}</td>
                      <td className="p-4 text-sm text-gray-800 font-medium">{inv.amount}</td>
                      <td className="p-4 text-sm">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-right">
                        <button 
                          onClick={() => handleDownload(inv.id)}
                          disabled={loading}
                          className="text-gray-500 hover:text-teal-600 transition-colors p-2 rounded-lg hover:bg-teal-50"
                          title="Download PDF"
                        >
                          <Download size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 border-t border-gray-200 text-center">
              <button className="text-sm text-teal-600 font-medium hover:text-teal-700">
                View All Invoices
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Billing;
