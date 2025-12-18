import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: 'home', label: 'Home', path: '/home' },
    { icon: 'category', label: 'Catalog', path: '/gallery' },
    { icon: 'event_available', label: 'Appointment', path: '/book' }, // Highlighted action
    { icon: 'chat', label: 'Chat', path: '/chat' },
    { icon: 'person', label: 'Profile', path: '/profile' },
  ];

  // Hide nav on specific pages
  if (['/', '/login', '/splash'].includes(location.pathname) || location.pathname.startsWith('/book/')) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-md border-t border-primary/10 pb-safe z-50">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isMain = item.label === 'Book';
          
          if (isMain) {
             return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="relative -top-5 bg-primary text-white rounded-full p-4 shadow-lg shadow-primary/30 transition-transform active:scale-95"
              >
                <span className="material-symbols-outlined text-2xl">
                  {item.icon}
                </span>
              </button>
             )
          }

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-text-muted'
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${isActive ? 'filled' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;