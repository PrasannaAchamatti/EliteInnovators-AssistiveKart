import React from 'react';
import { Package, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const TopProducts = ({ products, loading }) => {
  const navigate = useNavigate();
  return (
    <div className="glass-card flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-gray-100/50 flex justify-between items-center bg-white/40">
        <h3 className="text-lg font-bold text-gray-800">Top Selling Products</h3>
        <button onClick={() => navigate('/admin/products')} className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">View Report</button>
      </div>
      
      <div className="p-6 space-y-4">
        {loading ? (
          [1,2,3].map(i => (
            <div key={i} className="flex gap-4 items-center animate-pulse">
              <div className="w-14 h-14 bg-gray-200 rounded-lg shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-3 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          ))
        ) : products?.map((product, index) => (
          <div key={product.id} className="flex items-center gap-4 group">
            <div className="relative shrink-0">
              <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 overflow-hidden">
                <Package size={24} className="text-gray-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute -top-2 -left-2 w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                {index + 1}
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm truncate group-hover:text-teal-600 transition-colors">
                {product.name}
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">{product.category}</p>
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-medium text-gray-700">
                  {product.unitsSold} sold
                </span>
                <span className="text-sm font-bold text-teal-600 flex items-center gap-1">
                  <TrendingUp size={12} />
                  ₹{(product.revenue / 1000).toFixed(1)}k
                </span>
              </div>
              
              {/* Progress bar for visualization */}
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-teal-400 to-teal-500 h-1.5 rounded-full" 
                  style={{ width: `${Math.max(20, 100 - (index * 20))}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
