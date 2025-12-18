import React from 'react';
import { useNavigate } from 'react-router-dom';

const Services: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    'Suit Stitching',
    'Gown Stitching',
    'Lehenga Stitching',
    'Blouse Stitching',
    'Kurti Stitching',
    'Maxi Dress Stitching',
    'Sharara Stitching',
    'Gharara Stitching',
    'Corset Top Stitching',
  ];

  const customDesigners = [
    'Wedding dress',
    'Custom Mehandi / Haldi dresses',
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-primary/5">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <span className="material-symbols-outlined text-primary text-2xl">arrow_back</span>
        </button>
        <h1 className="text-2xl font-sans font-extrabold text-primary">Services</h1>
        <div className="w-8" />
      </header>

      <main className="p-4 space-y-6">
        <section>
          <h2 className="text-2xl font-sans font-extrabold text-primary mb-4 leading-tight"><span className="text-[#8B1823]">Our</span> <span className="text-black">Services</span></h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <button
                key={s}
                className="text-left bg-white p-5 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border border-primary/10 group"
                onClick={() => navigate('/book')}
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center text-primary material-symbols-outlined text-xl group-hover:scale-110 transition-transform">design_services</span>
                  <div className="flex-1">
                    <p className="font-semibold text-primary text-base leading-tight">{s}</p>
                    <p className="text-sm text-secondary font-medium mt-1 leading-relaxed">Professional tailoring and fittings</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-sans font-extrabold text-primary mb-4 leading-tight"><span className="text-[#8B1823]">Custom</span> <span className="text-black">Dress Designer</span></h2>
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-primary/10">
            <p className="text-text-muted text-base font-medium mb-6 leading-relaxed">Work with our designers for fully custom creations for special occasions.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {customDesigners.map((cd) => (
                <div key={cd} className="p-4 rounded-lg bg-primary/5">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-3xl text-primary">brush</span>
                    <div>
                      <p className="font-bold text-primary">{cd}</p>
                      <p className="text-sm text-text-muted mt-1">Custom consultations, fittings, and hand-finishing</p>
                      <button onClick={() => navigate('/book')} className="mt-3 inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm">Book Designer</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Services;
