import React, { useState, useEffect } from 'react';
import { dashboardApi } from '../services/api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Activity, Users, ShoppingBag, DollarSign, Download } from 'lucide-react';
import toast from 'react-hot-toast';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Analytics = () => {
  const [stats, setStats] = useState({});
  const [categoryData, setCategoryData] = useState({ labels: [], datasets: [] });
  const [orderStatusData, setOrderStatusData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const [statsData, catData, orderData] = await Promise.all([
          dashboardApi.getStatistics(),
          dashboardApi.getCategoryData(),
          dashboardApi.getOrderStatusData()
        ]);
        setStats(statsData);
        if (catData && catData.labels && catData.labels.length > 0) {
            setCategoryData({
              ...catData,
              datasets: [{
                  ...catData.datasets[0],
                  backgroundColor: ['#14b8a6', '#0ea5e9', '#8b5cf6', '#f43f5e', '#f59e0b', '#10b981'],
              }]
            });
        }
        if (orderData && orderData.labels && orderData.labels.length > 0) {
            setOrderStatusData({
              ...orderData,
              datasets: [{
                  ...orderData.datasets[0],
                  backgroundColor: ['#3b82f6', '#10b981', '#ef4444', '#f59e0b'],
              }]
            });
        }
      } catch (error) {
        console.error("Error fetching analytics", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
        <button 
          onClick={() => {
            toast.success('Generating Analytics Report...');
            setTimeout(() => toast.success('Report downloaded successfully!'), 1500);
          }}
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm"
        >
          <Download size={16} />
          Generate Report
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Total Revenue</p>
            <h3 className="text-2xl font-bold text-gray-800">₹{stats.totalRevenue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}</h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
            <DollarSign size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Total Orders</p>
            <h3 className="text-2xl font-bold text-gray-800">{stats.totalOrders || 0}</h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <ShoppingBag size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Total Customers</p>
            <h3 className="text-2xl font-bold text-gray-800">{stats.totalCustomers || 0}</h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Users size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Total Products</p>
            <h3 className="text-2xl font-bold text-gray-800">{stats.totalProducts || 0}</h3>
          </div>
          <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
            <Activity size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Orders by Status</h2>
          <div className="h-72 flex items-center justify-center">
            {orderStatusData.labels?.length > 0 ? (
                <Bar 
                    data={orderStatusData} 
                    options={{ 
                        responsive: true, 
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } }
                    }} 
                />
            ) : (
                <p className="text-gray-400">No order data available</p>
            )}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Products by Category</h2>
          <div className="h-72 flex items-center justify-center">
            {categoryData.labels?.length > 0 ? (
                <Doughnut 
                    data={categoryData} 
                    options={{ 
                        responsive: true, 
                        maintainAspectRatio: false,
                        plugins: { legend: { position: 'right' } }
                    }} 
                />
            ) : (
                <p className="text-gray-400">No category data available</p>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Analytics;
