import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-primary text-background overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="z-10 flex flex-col items-center animate-fade-in">
        <div className="w-20 h-20 border-2 border-secondary rounded-full flex items-center justify-center mb-6">
             <span className="material-symbols-outlined text-5xl text-secondary">
                styler
            </span>
        </div>
        <h1 className="text-5xl font-bold tracking-[0.2em] font-sans uppercase text-secondary">NASHALA</h1>
        <p className="text-sm tracking-[0.3em] uppercase mt-2 font-medium">Couture</p>
      </div>
      <div className="absolute bottom-10 z-10">
         <div className="w-8 h-8 border-t-2 border-r-2 border-secondary rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default Splash;