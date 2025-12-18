import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const TopNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: 'home', label: 'Home', path: '/home' },
    { icon: 'category', label: 'Catalog', path: '/gallery' },
    { icon: 'event_available', label: 'Appointment', path: '/book' },
    { icon: 'chat', label: 'Chat', path: '/chat' },
    { icon: 'person', label: 'Profile', path: '/profile' },
  ];

  // Hide nav on specific pages
  if (['/', '/login', '/splash'].includes(location.pathname) || location.pathname.startsWith('/book/')) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 bg-background/90 backdrop-blur-md border-b border-primary/10 z-50">
      <div className="flex justify-center items-center h-16 px-4">
        <div className="flex space-x-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const isMain = item.label === 'Book';

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive ? 'bg-primary text-white' : 'text-text-muted hover:bg-primary/10'
                } ${isMain ? 'bg-primary text-white shadow-lg' : ''}`}
              >
                <span className={`material-symbols-outlined ${isActive || isMain ? 'filled' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TopNav;