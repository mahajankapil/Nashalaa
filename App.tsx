import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import BookingWizard from './pages/BookingWizard';
import Tracking from './pages/Tracking';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import Coins from './pages/Coins';
import Services from './pages/Services';
import AddAddress from './pages/AddAddress';
import BottomNav from './components/BottomNav';
import TopNav from './components/TopNav';

// Wrapper to include navigation
const LayoutWithNav: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen bg-background relative">
            <div className="hidden lg:block">
                <TopNav />
            </div>
            <div className="pt-0 lg:pt-16 pb-16 lg:pb-0">
                {children}
            </div>
            <div className="lg:hidden">
                <BottomNav />
            </div>
        </div>
    );
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        
        {/* Main App Routes */}
        <Route path="/home" element={<LayoutWithNav><Home /></LayoutWithNav>} />
        <Route path="/gallery" element={<LayoutWithNav><Gallery /></LayoutWithNav>} />
        <Route path="/services" element={<LayoutWithNav><Services /></LayoutWithNav>} />
        <Route path="/book" element={<BookingWizard />} />
        <Route path="/tracking" element={<LayoutWithNav><Tracking /></LayoutWithNav>} />
        <Route path="/chat" element={<LayoutWithNav><Chat /></LayoutWithNav>} />
        <Route path="/profile" element={<LayoutWithNav><Profile /></LayoutWithNav>} />
        <Route path="/coins" element={<LayoutWithNav><Coins /></LayoutWithNav>} />
        <Route path="/add-address" element={<AddAddress />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;