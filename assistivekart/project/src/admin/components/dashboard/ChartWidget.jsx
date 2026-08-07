import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut, Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true,
        boxWidth: 8,
        padding: 20,
        font: {
          family: "'Inter', sans-serif",
          size: 12
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      titleColor: '#0f172a',
      bodyColor: '#64748b',
      borderColor: 'rgba(0,0,0,0.05)',
      borderWidth: 1,
      padding: 12,
      boxPadding: 6,
      usePointStyle: true,
      titleFont: { family: "'Inter', sans-serif", size: 14, weight: 'bold' },
      bodyFont: { family: "'Inter', sans-serif", size: 13 }
    }
  },
  scales: {
    x: {
      grid: { display: false, drawBorder: false },
      ticks: { font: { family: "'Inter', sans-serif" }, color: '#94a3b8' }
    },
    y: {
      grid: { borderDash: [4, 4], color: '#f1f5f9', drawBorder: false },
      ticks: { font: { family: "'Inter', sans-serif" }, color: '#94a3b8', padding: 10 }
    }
  },
  interaction: {
    mode: 'index',
    intersect: false,
  },
  elements: {
    line: {
      tension: 0.4 // smooth curves
    }
  }
};

const pieOptions = {
  ...chartOptions,
  scales: {
    x: { display: false },
    y: { display: false }
  },
  cutout: '70%'
};

export const ChartWidget = ({ title, type, data, loading }) => {
  if (loading || !data) {
    return (
      <div className="glass-card p-6 h-full min-h-[350px] flex flex-col">
        <h3 className="text-lg font-bold text-gray-800 mb-6">{title}</h3>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-teal-200 border-t-teal-500 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  // Inject colors if not provided
  let chartData = { ...data };
  if (type === 'line') {
    chartData.datasets = data.datasets.map(ds => ({
      ...ds,
      borderColor: '#14b8a6',
      backgroundColor: 'rgba(20, 184, 166, 0.1)',
      borderWidth: 2,
      fill: true,
      pointBackgroundColor: '#ffffff',
      pointBorderColor: '#14b8a6',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
    }));
  } else if (type === 'bar') {
    chartData.datasets = data.datasets.map(ds => ({
      ...ds,
      backgroundColor: '#14b8a6',
      borderRadius: 6,
      barThickness: 'flex',
      maxBarThickness: 32,
    }));
  } else if (type === 'doughnut' || type === 'pie') {
    chartData.datasets = data.datasets.map(ds => ({
      ...ds,
      backgroundColor: ['#14b8a6', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6'],
      borderWidth: 0,
      hoverOffset: 4
    }));
  }

  const renderChart = () => {
    switch (type) {
      case 'line': return <Line options={chartOptions} data={chartData} />;
      case 'bar': return <Bar options={chartOptions} data={chartData} />;
      case 'doughnut': return <Doughnut options={{...pieOptions, cutout: '75%'}} data={chartData} />;
      case 'pie': return <Pie options={{...pieOptions, cutout: '0%'}} data={chartData} />;
      default: return null;
    }
  };

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-gray-800 mb-6">{title}</h3>
      <div className="flex-1 min-h-[250px] relative w-full">
        {renderChart()}
      </div>
    </div>
  );
};
