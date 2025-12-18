import React from 'react';
import { useNavigate } from 'react-router-dom';

const Gallery: React.FC = () => {
    const navigate = useNavigate();
    const categories = ['All', 'Bridal', 'Sarees', 'Lehengas', 'Anarkali'];
    
    return (
        <div className="min-h-screen bg-background pb-20">
            <header className="lg:hidden sticky top-0 z-10 bg-background/90 backdrop-blur-sm p-4 flex items-center justify-between border-b border-primary/5">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2"><span className="material-symbols-outlined text-2xl">arrow_back</span></button>
                <h1 className="text-2xl font-sans font-extrabold text-primary">Design Catalog</h1>
                <span className="material-symbols-outlined text-2xl p-2 text-primary">search</span>
            </header>

            <div className="p-4 overflow-x-auto no-scrollbar flex gap-2 sticky top-16 bg-background z-10 py-2">
                {categories.map((cat, i) => (
                    <button key={cat} className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-white shadow-md' : 'bg-white text-text-main border border-primary/10'}`}>
                        {cat}
                    </button>
                ))}
            </div>

            <div className="p-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="group relative break-inside-avoid">
                        <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-primary/5 aspect-[3/4] group-hover:shadow-2xl group-hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2">
                            <img src={`https://picsum.photos/400/600?random=${i+20}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Design" />
                            <div className="absolute top-3 right-3">
                                <button className="w-9 h-9 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200 shadow-lg hover:shadow-xl">
                                    <span className="material-symbols-outlined text-lg">favorite_border</span>
                                </button>
                            </div>
                            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                                <p className="text-white font-bold text-base leading-tight">Design #{2024 + i}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Gallery;