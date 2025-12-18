import React from 'react';
import { useNavigate } from 'react-router-dom';

const Chat: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col h-screen bg-background">
            <header className="bg-background/90 backdrop-blur-md p-4 flex items-center gap-4 border-b border-primary/5 shadow-lg z-10">
                <button onClick={() => navigate(-1)}><span className="material-symbols-outlined">arrow_back</span></button>
                <div className="relative">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-10 h-10 rounded-full border border-primary/20" alt="Tailor" />
                     <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                </div>
                <div className="flex-1">
                    <h1 className="font-bold text-primary leading-tight">Anjali Verma</h1>
                    <p className="text-xs text-green-600 font-medium">Online</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center"><span className="material-symbols-outlined">call</span></button>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f8f5f2]">
                <div className="flex gap-3 max-w-[85%]">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-8 h-8 rounded-full self-end mb-1" alt="Tailor" />
                     <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-lg text-sm text-text-main border border-primary/5">
                        <p>Hello! I'm Anjali. I'm excited to start working on your bridal wear. Have you finalized the fabric?</p>
                        <span className="text-[10px] text-text-muted mt-1 block">10:00 AM</span>
                     </div>
                </div>

                <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
                     <div className="bg-primary text-white p-3 rounded-2xl rounded-br-none shadow-md text-sm">
                        <p>Hi Anjali! Yes, I have a picture of the fabric I'd like to use.</p>
                     </div>
                </div>

                <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
                     <div className="bg-primary p-1 rounded-2xl rounded-br-none shadow-md overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=300" className="rounded-xl w-48" alt="Fabric" />
                        <div className="flex justify-end px-2 pb-1">
                             <span className="text-[10px] text-white/80">10:01 AM</span>
                        </div>
                     </div>
                </div>

                 <div className="flex gap-3 max-w-[85%]">
                     <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-8 h-8 rounded-full self-end mb-1" alt="Tailor" />
                     <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-lg text-sm text-text-main border border-primary/5">
                        <p>That's beautiful! I'll check availability.</p>
                        <span className="text-[10px] text-text-muted mt-1 block">10:03 AM</span>
                     </div>
                </div>
            </div>

            <div className="p-3 bg-white border-t border-primary/10 flex items-center gap-2">
                <button className="p-2 text-text-muted hover:bg-primary/5 rounded-full"><span className="material-symbols-outlined">add_circle</span></button>
                <input type="text" placeholder="Type message..." className="flex-1 bg-gray-100 rounded-full py-2.5 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/20" />
                <button className="p-2.5 bg-primary text-white rounded-full hover:bg-primary/90 shadow-md"><span className="material-symbols-outlined text-xl">send</span></button>
            </div>
        </div>
    );
};
export default Chat;