import React from 'react';
import { Home, Zap, MessageSquare, Library, BarChart3, Settings } from 'lucide-react';
import { cn } from '../utils/helpers';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: number;
}

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = React.useState('home');

  const navItems: NavItem[] = [
    { icon: <Home className="w-5 h-5" />, label: 'Home', href: '/' },
    { icon: <Zap className="w-5 h-5" />, label: 'Generator', href: '/generator' },
    { icon: <MessageSquare className="w-5 h-5" />, label: 'Chat', href: '/chat' },
    { icon: <Library className="w-5 h-5" />, label: 'Library', href: '/library' },
    { icon: <BarChart3 className="w-5 h-5" />, label: 'Analytics', href: '/analytics' },
  ];

  return (
    <aside className="hidden md:flex w-64 border-r border-white/10 bg-dark-900/50 backdrop-blur-sm flex-col">
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => setActiveItem(item.href)}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
              activeItem === item.href
                ? 'bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            )}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
            {item.badge && (
              <span className="ml-auto bg-neon-purple text-white text-xs font-bold px-2 py-1 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
