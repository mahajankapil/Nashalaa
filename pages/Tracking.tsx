import React from 'react';
import { useNavigate } from 'react-router-dom';

const Tracking: React.FC = () => {
    const navigate = useNavigate();

    const steps = [
        { title: "Requested", date: "10 Nov 2024", completed: true },
        { title: "Measurement Complete", date: "15 Nov 2024", completed: true },
        { title: "Fabric Collected", date: "20 Nov 2024", completed: true },
        { title: "Stitching", date: "In Progress", completed: false, current: true },
        { title: "Quality Check", date: "Pending", completed: false },
        { title: "Ready for Delivery", date: "Pending", completed: false },
    ];

    return (
        <div className="min-h-screen bg-background">
             <header className="lg:hidden sticky top-0 z-10 bg-background p-4 flex items-center gap-4 border-b border-primary/5">
                <button onClick={() => navigate('/home')}><span className="material-symbols-outlined">arrow_back</span></button>
                <h1 className="text-lg font-bold text-primary">Order #NSH2024</h1>
            </header>

            <div className="p-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-primary/10 flex gap-4 mb-8">
                    <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=200" className="w-20 h-24 object-cover rounded-lg" alt="Item" />
                    <div className="flex-1 py-1">
                        <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">Estimated Delivery: 25 Dec</p>
                        <h2 className="font-sans font-bold text-lg text-primary leading-tight mb-1">Embroidered Bridal Lehenga</h2>
                        <p className="text-text-muted text-sm">Order ID: #NSH12345</p>
                    </div>
                </div>

                <div className="px-2">
                    {steps.map((step, index) => (
                        <div key={index} className="flex gap-4 relative pb-8 last:pb-0">
                            {index !== steps.length - 1 && (
                                <div className={`absolute left-[11px] top-6 bottom-0 w-0.5 ${step.completed ? 'bg-primary' : 'bg-gray-200'}`}></div>
                            )}
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 shrink-0 ${
                                step.completed ? 'bg-primary text-white' : 
                                step.current ? 'bg-white border-4 border-secondary shadow-lg shadow-secondary/30' : 'bg-gray-200'
                            }`}>
                                {step.completed && <span className="material-symbols-outlined text-sm">check</span>}
                                {step.current && <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>}
                            </div>
                            <div className={`${step.completed || step.current ? 'opacity-100' : 'opacity-40'} -mt-1`}>
                                <h3 className="font-bold text-primary text-base">{step.title}</h3>
                                <p className="text-sm text-text-muted">{step.date}</p>
                                {step.current && <p className="text-xs text-secondary font-medium mt-1">Your custom outfit is being crafted.</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-primary/10">
                <button onClick={() => navigate('/chat')} className="w-full bg-primary/5 text-primary font-bold py-3 rounded-xl border border-primary/20 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">support_agent</span>
                    Need Help? Chat with Tailor
                </button>
            </div>
        </div>
    );
};
export default Tracking;