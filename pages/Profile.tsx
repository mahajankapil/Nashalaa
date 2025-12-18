import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background pb-24">
             <header className="lg:hidden p-4 flex justify-between items-center sticky top-0 bg-background/90 backdrop-blur-sm z-10">
                <h1 className="text-2xl font-sans font-extrabold text-primary">My Profile</h1>
                <button className="text-primary font-bold text-sm">Edit</button>
            </header>

            <div className="px-4 flex flex-col items-center mb-8">
                <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center text-primary font-sans text-3xl font-bold mb-4 border-2 border-secondary">Km</div>
                <h2 className="text-2xl font-bold text-text-main leading-tight">Kapil Mahajan</h2>
                <p className="text-text-muted text-base font-medium">+91 8788177926</p>
                
                <div onClick={() => navigate('/coins')} className="mt-6 w-full bg-gradient-to-r from-primary to-[#5a0000] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden cursor-pointer group">
                    <div className="absolute right-0 top-0 h-full w-1/2 bg-white/5 skew-x-12 transform origin-bottom-right group-hover:translate-x-2 transition-transform"></div>
                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Coins</p>
                            <p className="text-3xl font-bold font-sans text-secondary">100</p>
                            <div className="inline-flex items-center gap-1 bg-black/20 rounded-full px-2 py-0.5 mt-2 text-xs">
                                <span className="material-symbols-outlined text-xs text-secondary">workspace_premium</span>
                                <span>Emerald Tier</span>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-4xl opacity-50">diamond</span>
                    </div>
                </div>
            </div>

            <div className="px-4 space-y-4">
                <div className="bg-white rounded-2xl shadow-xl border border-primary/5 overflow-hidden hover:shadow-2xl transition-shadow">
                    <div className="p-5 border-b border-gray-100 flex justify-between items-center cursor-pointer hover:bg-primary/5 transition-colors">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-primary bg-gradient-to-br from-primary/10 to-primary/5 p-3 rounded-xl text-xl">straighten</span>
                            <span className="font-semibold text-primary text-base">My Measurements</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 text-xl">chevron_right</span>
                    </div>
                    <div className="p-5 border-b border-gray-100 flex justify-between items-center cursor-pointer hover:bg-primary/5 transition-colors">
                        <div className="flex items-center gap-4">
                             <span className="material-symbols-outlined text-primary bg-gradient-to-br from-primary/10 to-primary/5 p-3 rounded-xl text-xl">shopping_bag</span>
                            <span className="font-semibold text-primary text-base">Orders</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 text-xl">chevron_right</span>
                    </div>
                     <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                             <span className="material-symbols-outlined text-primary bg-primary/5 p-2 rounded-lg">location_on</span>
                            <span className="font-medium">Addresses</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </div>
                </div>
            </div>

             <div className="px-4 mt-8">
                <button onClick={() => navigate('/login')} className="w-full py-4 text-red-500 font-bold bg-red-50 rounded-xl">Log Out</button>
            </div>
        </div>
    );
};
export default Profile;