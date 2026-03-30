import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, ShoppingBag, Settings, CreditCard, Bell, BarChart2, Star, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'messages' | 'analytics'>('overview');

  const stats = [
    { label: 'Active Orders', value: '3', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Completed', value: '142', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Avg. Rating', value: '4.9', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { label: 'Earnings', value: '$4,250', icon: CreditCard, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const recentOrders = [
    { id: 'ORD-1029', buyer: 'TechCorp Inc.', service: 'Modern minimalist logo design', status: 'In Progress', due: 'Tomorrow', price: 150 },
    { id: 'ORD-1028', buyer: 'Sarah Jenkins', service: 'React website development', status: 'In Review', due: 'Today', price: 450 },
    { id: 'ORD-1027', buyer: 'Mike Ross', service: 'SEO blog post', status: 'Completed', due: 'Oct 24', price: 45 },
    { id: 'ORD-1026', buyer: 'Harvey Specter', service: 'Social media management', status: 'Completed', due: 'Oct 20', price: 200 },
  ];

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
          <div className="flex items-center gap-4 mb-8">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100" 
              alt="User" 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h2 className="font-bold text-slate-900">John Doe</h2>
              <p className="text-sm text-slate-500">Level 2 Seller</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('overview')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium",
                activeTab === 'overview' ? "bg-green-50 text-green-600" : "text-slate-600 hover:bg-gray-50"
              )}
            >
              <LayoutDashboard className="w-4 h-4" /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium",
                activeTab === 'orders' ? "bg-green-50 text-green-600" : "text-slate-600 hover:bg-gray-50"
              )}
            >
              <ShoppingBag className="w-4 h-4" /> Orders
              <span className="ml-auto bg-green-100 text-green-600 py-0.5 px-2 rounded-full text-xs">3</span>
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium",
                activeTab === 'messages' ? "bg-green-50 text-green-600" : "text-slate-600 hover:bg-gray-50"
              )}
            >
              <MessageSquare className="w-4 h-4" /> Messages
              <span className="ml-auto bg-red-100 text-red-600 py-0.5 px-2 rounded-full text-xs">2</span>
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium",
                activeTab === 'analytics' ? "bg-green-50 text-green-600" : "text-slate-600 hover:bg-gray-50"
              )}
            >
              <BarChart2 className="w-4 h-4" /> Analytics
            </button>
            <div className="pt-4 mt-4 border-t border-gray-200">
              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium text-slate-600 hover:bg-gray-50">
                <Settings className="w-4 h-4" /> Settings
              </button>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <Link to="/onboarding" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
            Create New Gig
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 flex items-center gap-4 shadow-sm">
              <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", stat.bg, stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
            <button className="text-green-500 hover:underline text-sm font-medium">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-slate-500 text-sm border-b border-gray-200">
                  <th className="p-4 font-medium">Order ID</th>
                  <th className="p-4 font-medium">Buyer</th>
                  <th className="p-4 font-medium">Service</th>
                  <th className="p-4 font-medium">Due Date</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentOrders.map((order, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-slate-900">{order.id}</td>
                    <td className="p-4 text-slate-600">{order.buyer}</td>
                    <td className="p-4 text-slate-600 truncate max-w-[200px]">{order.service}</td>
                    <td className="p-4 text-slate-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" /> {order.due}
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-900">${order.price}</td>
                    <td className="p-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-medium",
                        order.status === 'Completed' ? "bg-green-100 text-green-700" :
                        order.status === 'In Progress' ? "bg-blue-100 text-blue-700" :
                        "bg-yellow-100 text-yellow-700"
                      )}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
