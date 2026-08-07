import React from 'react';
import { useNavigate } from 'react-router-dom';

export const ActivityTimeline = ({ activities, loading }) => {
  const navigate = useNavigate();
  return (
    <div className="glass-card flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-gray-100/50 flex justify-between items-center bg-white/40">
        <h3 className="text-lg font-bold text-gray-800">Activity Timeline</h3>
        <button onClick={() => navigate('/admin/orders')} className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">See All</button>
      </div>
      
      <div className="p-6 flex-1 overflow-y-auto no-scrollbar">
        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-4 animate-pulse">
                <div className="w-3 h-3 bg-gray-300 rounded-full mt-1.5 shrink-0"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative border-l border-gray-200 ml-3 space-y-8">
            {activities?.map((activity, idx) => (
              <div key={activity.id} className="relative pl-6 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-teal-500 border-2 border-white ring-4 ring-white shadow-sm group-hover:scale-125 transition-transform" />
                
                <div className="mb-1">
                  <h4 className="text-sm font-semibold text-gray-800">{activity.action}</h4>
                  <span className="text-xs text-teal-600 font-medium bg-teal-50 px-2 py-0.5 rounded ml-2 hidden group-hover:inline-block transition-opacity">New</span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{activity.details}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>{activity.time}</span>
                  <span>•</span>
                  <span>By {activity.user}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
