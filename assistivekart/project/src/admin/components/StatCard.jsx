import React from 'react';
import { motion } from 'framer-motion';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, delay = 0 }) => {
  const isPositive = trend === 'up';

  return (
    <motion.div 
      className="stat-card glass-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -5 }}
    >
      <div className="stat-header">
        <div>
          <h3 className="stat-title">{title}</h3>
          <p className="stat-value">{value}</p>
        </div>
        <div className="stat-icon-wrapper">
          <Icon size={24} className="stat-icon" />
        </div>
      </div>
      
      <div className="stat-footer">
        <span className={`trend-badge ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '↑' : '↓'} {Math.abs(trendValue)}%
        </span>
        <span className="trend-text">vs last month</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
