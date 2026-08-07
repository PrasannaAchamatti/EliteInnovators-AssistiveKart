import React, { useState, useEffect } from 'react';
import { 
  IndianRupee, 
  ShoppingCart, 
  Users, 
  RefreshCw,
  CreditCard,
  AlertCircle
} from 'lucide-react';
import { dashboardApi } from '../services/api';
import toast from 'react-hot-toast';

// Dashboard Subcomponents
import StatCard from '../components/dashboard/StatCard';
import { ChartWidget } from '../components/dashboard/ChartWidget';
import { RecentOrders } from '../components/dashboard/RecentOrders';
import { RecentCustomers } from '../components/dashboard/RecentCustomers';
import { TopProducts } from '../components/dashboard/TopProducts';
import { QuickActions } from '../components/dashboard/QuickActions';
import { ActivityTimeline } from '../components/dashboard/ActivityTimeline';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState({
    stats: null,
    revenueChart: null,
    salesChart: null,
    categoryChart: null,
    orderStatusChart: null,
    recentOrders: null,
    recentCustomers: null,
    topProducts: null,
    timeline: null,
    performance: null
  });

  const fetchDashboardData = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      // Fetch all data in parallel
      const [
        stats, 
        revenueChart, 
        salesChart, 
        categoryChart, 
        orderStatusChart,
        recentOrders,
        recentCustomers,
        topProducts,
        timeline,
        performance
      ] = await Promise.all([
        dashboardApi.getStatistics(),
        dashboardApi.getRevenueData(),
        dashboardApi.getSalesData(),
        dashboardApi.getCategoryData(),
        dashboardApi.getOrderStatusData(),
        dashboardApi.getRecentOrders(),
        dashboardApi.getRecentCustomers(),
        dashboardApi.getTopProducts(),
        dashboardApi.getActivityTimeline(),
        dashboardApi.getPerformanceSummary()
      ]);

      setData({
        stats,
        revenueChart,
        salesChart,
        categoryChart,
        orderStatusChart,
        recentOrders,
        recentCustomers,
        topProducts,
        timeline,
        performance
      });
      
      if (isRefresh) {
        toast.success('Dashboard refreshed successfully');
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Failed to load some dashboard widgets. Please check your connection and try again.');
      toast.error('Failed to refresh dashboard');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Format current date
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  if (error && !data.stats) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong.</h2>
        <p className="text-gray-500 mb-6 max-w-md">{error}</p>
        <button 
          onClick={() => fetchDashboardData()}
          className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-lg shadow-teal-500/30 flex items-center gap-2"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-8">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            Welcome Back, Admin <span className="inline-block origin-bottom-right hover:animate-pulse">👋</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">{currentDate}</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => fetchDashboardData(true)}
            disabled={loading || refreshing}
            className="p-2.5 bg-white border border-gray-200 text-gray-600 rounded-full shadow-sm hover:text-teal-600 hover:border-teal-200 transition-all disabled:opacity-50"
            title="Refresh Data"
          >
            <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
          </button>
          <button 
            onClick={() => {
              import('react-hot-toast').then(module => {
                const toast = module.toast || module.default;
                toast.success('Report generation started. We will notify you when it is ready.');
              });
            }}
            className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-md shadow-teal-500/20 text-sm"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Grid - Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Total Revenue" 
          value={loading ? '...' : `₹${(data.stats?.totalRevenue || 0).toLocaleString()}`} 
          icon={IndianRupee} 
          trend="up" 
          trendValue={12.5} 
          colorClass="bg-teal-100 text-teal-600"
        />
        <StatCard 
          title="Total Orders" 
          value={loading ? '...' : (data.stats?.totalOrders || 0).toLocaleString()} 
          icon={ShoppingCart} 
          trend="up" 
          trendValue={8.2} 
          colorClass="bg-blue-100 text-blue-600"
        />
        <StatCard 
          title="Active Customers" 
          value={loading ? '...' : (data.stats?.activeCustomers || 0).toLocaleString()} 
          icon={Users} 
          trend="up" 
          trendValue={4.3} 
          colorClass="bg-purple-100 text-purple-600"
        />
        <StatCard 
          title="Refund Requests" 
          value={loading ? '...' : data.stats?.refundRequests || 0} 
          icon={CreditCard} 
          trend="down" 
          trendValue={1.2} 
          colorClass="bg-red-100 text-red-600"
        />
      </div>

      {/* Main Charts - Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <ChartWidget 
            title="Revenue Overview" 
            type="line" 
            data={data.revenueChart} 
            loading={loading} 
          />
        </div>
        <div className="lg:col-span-1">
          <ChartWidget 
            title="Revenue by Category" 
            type="doughnut" 
            data={data.categoryChart} 
            loading={loading} 
          />
        </div>
      </div>

      {/* Complex Row - Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 h-[450px]">
          <RecentOrders orders={data.recentOrders} loading={loading} />
        </div>
        <div className="lg:col-span-1 h-[450px]">
          <RecentCustomers customers={data.recentCustomers} loading={loading} />
        </div>
      </div>

      {/* Final Row - Row 4 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="h-[400px]">
          <TopProducts products={data.topProducts} loading={loading} />
        </div>
        <div className="h-[400px]">
          <QuickActions />
        </div>
        <div className="h-[400px]">
          <ActivityTimeline activities={data.timeline} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
