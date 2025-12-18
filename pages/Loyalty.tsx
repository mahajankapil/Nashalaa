import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Loyalty: React.FC = () => {
    const navigate = useNavigate();
    const [copied, setCopied] = useState(false);
    const referralCode = 'AMIT808';

    const rewards = [
        { title: 'Complimentary Fabric Swatch Kit', cost: 2500, icon: 'palette' },
        { title: '₹2000 Off Your Next Order', cost: 5000, icon: 'local_offer' },
        { title: 'Priority Fitting Session', cost: 7500, icon: 'event_available' },
    ];

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(referralCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch (e) {
            // fallback
            alert('Copy failed — please copy manually');
        }
    };

    return (
        <div className="min-h-screen bg-background">
             <header className="p-4 flex items-center gap-4 bg-background">
                <button onClick={() => navigate(-1)}><span className="material-symbols-outlined">arrow_back</span></button>
                <h1 className="text-lg font-sans font-bold text-primary">Loyalty & Rewards</h1>
            </header>

            <div className="p-4 pt-3 space-y-6">
                {/* Coins Card */}
                <div className="rounded-2xl overflow-hidden shadow-lg relative bg-gradient-to-b from-[#7a2a2a] to-transparent">
                    <div className="p-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-xs text-white/80 uppercase tracking-wider">Coins Balance</p>
                                <div className="flex items-center gap-3 mt-2">
                                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary text-xl">₹</div>
                                    <p className="text-4xl font-bold text-white">12,500</p>
                                </div>
                            </div>
                            <button className="bg-white/90 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2"> 
                                <span className="material-symbols-outlined">history</span>
                                History
                            </button>
                        </div>
                        <div className="mt-4 bg-white/90 p-3 rounded-lg inline-flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">workspace_premium</span>
                            <div>
                                <p className="font-semibold text-primary">Emerald Tier</p>
                                <p className="text-xs text-text-muted">Earn 2× coins on bridal</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Referral */}
                <div>
                    <h2 className="text-lg font-bold text-primary mb-2">Share the Luxury</h2>
                    <p className="text-text-muted mb-4">Refer a friend and you both receive exclusive coin bonuses.</p>

                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-primary/5">
                        <p className="text-sm text-text-muted mb-3">Your unique referral code</p>
                        <div className="rounded-lg border-2 border-dashed border-primary/20 p-4 flex items-center justify-between">
                            <span className="text-xl font-bold text-primary tracking-widest">{referralCode}</span>
                            <div className="flex items-center gap-3">
                                <button onClick={copyCode} className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2">
                                    <span className="material-symbols-outlined">content_copy</span>
                                    {copied ? 'Copied' : 'Copy Code'}
                                </button>
                                <button onClick={() => alert('Share dialog not implemented')} className="bg-primary/10 text-primary px-3 py-2 rounded-lg">
                                    <span className="material-symbols-outlined">share</span>
                                </button>
                            </div>
                        </div>
                        <p className="text-center text-sm text-secondary mt-3">Give 1000 Coins, Get 1000 Coins</p>
                    </div>
                </div>

                {/* Rewards */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-lg font-bold text-primary">Redeem Rewards</h2>
                        <button className="text-sm text-secondary">View All</button>
                    </div>

                    <div className="space-y-4">
                        {rewards.map((r) => (
                            <div key={r.title} className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">{r.icon}</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-primary">{r.title}</p>
                                        <p className="text-sm text-secondary mt-1">{r.cost.toLocaleString()} Coins</p>
                                    </div>
                                </div>
                                <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold">Redeem</button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-4">
                    <button className="text-sm text-text-muted underline">Learn more about Nashala Coins</button>
                </div>
            </div>
        </div>
    );
};
export default Loyalty;