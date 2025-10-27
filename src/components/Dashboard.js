import { createIcon } from '../utils/icons.js';
import { state } from '../state.js';

export function Dashboard() {
  const stats = state.getStats();
  
  const dashboard = document.createElement('div');
  dashboard.className = 'dashboard-stats';
  
  const statCards = [
    {
      label: 'Total Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: 'dollar-sign',
      change: '+12.5%',
      positive: true
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      icon: 'shopping-bag',
      change: `${stats.orderGrowth > 0 ? '+' : ''}${stats.orderGrowth}%`,
      positive: stats.orderGrowth >= 0
    },
    {
      label: 'Pending Orders',
      value: stats.pendingOrders,
      icon: 'clock',
      change: 'Needs attention',
      positive: false
    },
    {
      label: 'Pending Reviews',
      value: stats.pendingReviews,
      icon: 'message-circle',
      change: 'Awaiting moderation',
      positive: false
    }
  ];
  
  statCards.forEach(stat => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    
    card.innerHTML = `
      <div class="stat-header">
        <span class="stat-label">${stat.label}</span>
        <div class="stat-icon">${createIcon(stat.icon)}</div>
      </div>
      <div class="stat-value">${stat.value}</div>
      <div class="stat-change ${stat.positive ? '' : 'negative'}">${stat.change}</div>
    `;
    
    dashboard.appendChild(card);
  });
  
  return dashboard;
}
