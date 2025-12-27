import React from 'react';
import { Zap, Menu, LogOut, Settings } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Button } from './Button';
import { formatNumber } from '../utils/helpers';

const Header: React.FC = () => {
  const { user, setShowCreditModal, setShowGeneratorModal } = useAppStore();
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-dark-950/80 backdrop-blur-xl">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
            <span className="text-white font-bold text-lg">⚡</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Epic Tech Media</h1>
            <p className="text-xs text-gray-400">AI Content Creation</p>
          </div>
        </div>

        {/* Center - Credits Display */}
        <div className="hidden md:flex items-center gap-4">
          <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
            <Zap className="w-5 h-5 text-neon-cyan" />
            <span className="text-sm font-medium">
              {formatNumber(user?.credits || 0)} Credits
            </span>
          </div>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCreditModal(true)}
            icon={<Zap className="w-4 h-4" />}
          >
            Buy Credits
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowGeneratorModal(true)}
          >
            Generate
          </Button>

          {/* Mobile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 glass rounded-lg shadow-xl overflow-hidden">
                <div className="p-4 border-b border-white/10">
                  <p className="text-sm text-gray-400">Signed in as</p>
                  <p className="font-medium text-white truncate">{user?.email}</p>
                </div>
                <div className="p-2 space-y-1">
                  <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-left">
                    <Settings className="w-4 h-4" />
                    <span className="text-sm">Settings</span>
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-red-500/10 rounded-lg transition-colors text-left text-red-400">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
