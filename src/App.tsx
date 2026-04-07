/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar, Header } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { UserManagement } from './components/UserManagement';
import { Finance } from './components/Finance';
import { WalletManagement } from './components/Wallet';
import { AIAnalytics } from './components/AIAnalytics';
import { Bookings } from './components/Bookings';
import { Partners } from './components/Partners';
import { Referrals } from './components/Referrals';
import { Settings } from './components/Settings';
import { Notifications } from './components/Notifications';
import { Screen } from './types';
import { motion, AnimatePresence } from 'motion/react';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'bookings':
        return <Bookings />;
      case 'finance':
        return <Finance />;
      case 'wallet':
        return <WalletManagement />;
      case 'partners':
        return <Partners />;
      case 'referrals':
        return <Referrals />;
      case 'analytics':
        return <AIAnalytics />;
      case 'settings':
        return <Settings />;
      case 'notifications':
        return <Notifications />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <h2 className="text-2xl font-bold mb-2">Bu sayfa henüz hazır değil</h2>
            <p>Seçilen ekran ({currentScreen}) geliştirme aşamasındadır.</p>
            <button 
              onClick={() => setCurrentScreen('dashboard')}
              className="mt-6 px-6 py-2 bg-cyan-600 text-white rounded-xl font-bold"
            >
              Panele Dön
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface">
      <Sidebar currentScreen={currentScreen} setScreen={setCurrentScreen} />
      
      <div className="pl-64">
        <Header />
        
        <main className="pt-24 pb-12 px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default App;

