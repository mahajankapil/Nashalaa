import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [isSearchSticky, setIsSearchSticky] = useState(false);
  const [isAddressHidden, setIsAddressHidden] = useState(false);
  const [showLocationSheet, setShowLocationSheet] = useState(false);

  // Mock user location - in real app this would come from user preferences/API
  const [userLocation] = useState({
    area: 'Sadashiv Peth',
    fullAddress: 'Sadashiv Peth, Pune, Maharashtra 411030'
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      // Only apply sticky behavior on mobile
      if (window.innerWidth < 1024) {
        const scrollY = window.scrollY;
        const scrollDirection = scrollY > lastScrollY ? 'down' : 'up';

        // Hide address and make search sticky when scrolling down past 60px (earlier trigger)
        if (scrollDirection === 'down' && scrollY > 60) {
          setIsAddressHidden(true);
          setIsSearchSticky(true);
        }
        // Show address and move search back when scrolling up
        else if (scrollDirection === 'up') {
          setIsAddressHidden(false);
          setIsSearchSticky(scrollY > 0);
        }

        lastScrollY = scrollY;
      } else {
        setIsSearchSticky(false);
        setIsAddressHidden(false);
      }
    };

    // Set initial state
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header - Mobile Only */}
      <header className={`lg:hidden transition-all duration-500 ease-out ${
        isSearchSticky
          ? 'fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md shadow-lg border-b border-primary/10'
          : 'relative bg-background'
      }`}>
        {/* Address Section - Hide when scrolling down */}
        {!isAddressHidden && (
          <div className="px-4 py-3 flex items-center justify-between transition-all duration-500 ease-out">
            {/* Location Display - Tappable */}
            <button
              onClick={() => setShowLocationSheet(true)}
              className="flex-1 text-left mr-4 min-w-0"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-primary text-base leading-tight truncate">
                    {userLocation.area}
                  </div>
                  <div className="text-text-muted text-sm leading-tight truncate">
                    {userLocation.fullAddress}
                  </div>
                </div>
              </div>
            </button>

            {/* Right Side Actions */}
            <div className="flex gap-3">
              <button onClick={() => navigate('/notifications')} className="relative">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-xl">notifications</span>
                </div>
                {/* Notification badge */}
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full border border-white"></span>
              </button>
              <button onClick={() => navigate('/favorites')}>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-xl">favorite</span>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Search Bar - Position changes based on address visibility */}
        <div className={`px-4 transition-all duration-500 ease-out bg-transparent ${isAddressHidden ? 'py-4' : 'pb-4'}`}>
          <div className="relative shadow-sm">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary/50 z-10">search</span>
            <input
              type="text"
              placeholder="What would you like to stitch today?"
              className="w-full bg-white/90 backdrop-blur-sm border border-primary/10 rounded-full py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-primary/40"
            />
          </div>
        </div>
      </header>

      {/* Location Selection Bottom Sheet */}
      {showLocationSheet && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowLocationSheet(false)}
          />

          {/* Bottom Sheet */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[80vh] overflow-hidden">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-primary">Select Location</h3>
                <button
                  onClick={() => setShowLocationSheet(false)}
                  className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-primary">close</span>
                </button>
              </div>

              {/* Current Location */}
              <button className="w-full flex items-center gap-3 p-4 bg-primary/5 rounded-2xl mb-4 border-2 border-primary/20">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-xl">my_location</span>
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-primary">Use Current Location</div>
                  <div className="text-sm text-text-muted">Detect your current location</div>
                </div>
                <span className="material-symbols-outlined text-primary/50">chevron_right</span>
              </button>

              {/* Saved Addresses */}
              <div className="space-y-3">
                <h4 className="font-medium text-primary mb-3">Saved Addresses</h4>

                {/* Home Address */}
                <button className="w-full flex items-center gap-3 p-4 bg-background rounded-2xl border border-primary/10">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl">home</span>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-primary">Home</div>
                    <div className="text-sm text-text-muted">123 MG Road, Sadashiv Peth, Pune...</div>
                  </div>
                  <span className="material-symbols-outlined text-primary/50">chevron_right</span>
                </button>

                {/* Work Address */}
                <button className="w-full flex items-center gap-3 p-4 bg-background rounded-2xl border border-primary/10">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl">work</span>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-primary">Work</div>
                    <div className="text-sm text-text-muted">456 FC Road, Shivaji Nagar, Pune...</div>
                  </div>
                  <span className="material-symbols-outlined text-primary/50">chevron_right</span>
                </button>

                {/* Add New Address */}
                <button className="w-full flex items-center gap-3 p-4 bg-primary/5 rounded-2xl border-2 border-dashed border-primary/20">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl">add</span>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-primary">Add New Address</div>
                    <div className="text-sm text-text-muted">Save a new delivery address</div>
                  </div>
                  <span className="material-symbols-outlined text-primary/50">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
        <div className={`lg:grid lg:grid-cols-2 lg:gap-4 px-4 overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-4 pb-2 lg:overflow-visible lg:flex-none ${isSearchSticky ? 'pt-24 lg:pt-0' : 'pt-0'}`}>
            {[
                { title: "Your Dream Outfit", sub: "Deliverd At Your Doorstep", img: "https://iili.io/fcnt7ku.png" },
                { title: "At Nashala", sub: "We Focus On Design, Fashion, Fit & Fitness", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=703,fit=crop/A1a5e9NEzDC5pQ7Q/untitled-design-AR03eG67ERCB6NeY.webp" },
                { title: "Design the Outfit", sub: "That Fits Your Vision", img: "https://iili.io/fcoqdBt.png" },
                { title: "Top Choice Revealed!", sub: "", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=615,fit=crop/A1a5e9NEzDC5pQ7Q/best-designer-tailor-near-me-jhEGkyTHUKoU7Gvz.webp" },
                { title: "Ladies Outfit Specialist", sub: "", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=476,fit=crop/A1a5e9NEzDC5pQ7Q/untitled-design-Yyv0Zzvw2jTjRzPZ.webp" },
                { title: "Fit Perfection Guarantee", sub: "Ritu Kumar Exclusive", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=488,fit=crop/A1a5e9NEzDC5pQ7Q/services-mv0J2E5Kp8ul27Vx.webp" },
                { title: "Pickup and Deliver to Your Door", sub: "we are offering safe pickup your fabric and deliver after service", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=504,fit=crop/A1a5e9NEzDC5pQ7Q/untitled-design-1-YD0wbyalgeS9k6J2.webp" },
            ].map((item, idx) => (
                <div key={idx} className="snap-center lg:snap-none min-w-[90%] lg:min-w-0 h-56 lg:h-64 rounded-2xl overflow-hidden relative shadow-lg group">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5">
                        <h2 className="text-white font-sans text-3xl font-extrabold leading-tight mb-2">{item.title}</h2>
                        <p className="text-white/90 text-base font-medium leading-relaxed">{item.sub}</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Tailoring Services */}
        <div className="px-4 py-6 lg:py-0">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-sans font-extrabold text-primary leading-tight"><span className="text-[#8B1823]">Stitching</span> <span className="text-black">Services</span></h2>
                <button onClick={() => navigate('/Services')} className="text-xs font-bold text-secondary uppercase tracking-wider">View All</button>
            </div>

            {/* Mobile: 2-row horizontal scroll together */}
            <div className="overflow-x-auto scroll-snap-x-mandatory no-scrollbar lg:hidden">
                <div className="flex flex-col gap-4 min-w-max px-4">
                    {/* Row 1 */}
                    <div className="flex gap-3">
                        {[
                            { name: '', price: '₹699', img: 'https://iili.io/flG43v4.png' },
                            { name: '', price: '₹1499', img: 'https://iili.io/flG42af.png' },
                            { name: '', price: '₹3099', img: 'https://iili.io/flMOHlV.png' },
                            { name: '', price: '₹499', img: 'https://iili.io/flMUbkl.png' },
                            { name: '', price: '₹349', img: 'https://iili.io/flMZdCl.png' },
                        ].map((s) => (
                            <button key={s.name} onClick={() => navigate('/services')} className="relative aspect-[3/4] w-32 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border border-primary/5 group scroll-snap-align-start">
                                <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent flex flex-col justify-start p-3">
                                    <p className="text-white text-base font-semibold leading-tight text-left" style={{textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'}}>{s.name}</p>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Row 2 */}
                    <div className="flex gap-3">
                        {[
                            { name: '', price: '₹2999', img: 'https://iili.io/flV5J72.png' },
                            { name: ' ', price: '₹2499', img: 'https://iili.io/flVcQiF.png' },
                            { name: '', price: '₹2499', img: 'https://iili.io/flVhi7t.png' },
                            { name: '', price: '₹2499', img: 'https://iili.io/flV4fZN.png' },
                            { name: '', price: '₹2499', img: 'https://iili.io/flWduZ7.png' },
                        ].map((s) => (
                            <button key={s.name} onClick={() => navigate('/services')} className="relative aspect-[3/4] w-32 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border border-primary/5 group scroll-snap-align-start">
                                <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent flex flex-col justify-start p-3">
                                    <p className="text-white text-base font-semibold leading-tight text-left" style={{textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'}}>{s.name}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Desktop: 4-column grid */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-3">
                {[
                    { name: 'Suit Stitching', price: '₹699', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=365,fit=crop/A1a5e9NEzDC5pQ7Q/1-ALpP2PJ8W8czj4VA.webp' },
                    { name: 'Anarkali Stitching', price: '₹1499', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/10-mePJgJvOn6tepLbx.webp' },
                    { name: 'Corset Top Stitching', price: '₹3099', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/6-dOqDZDyr7qsgNn4Z.webp' },
                    { name: 'Blouse Stitching', price: '₹499', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/8-m7VbDbwqMqU5k4Mg.webp' },
                    { name: 'Kurti Stitching', price: '₹349', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/2-dWxOLOlnBWC5q9GE.webp' },
                    { name: 'Maxi Dress Stitching', price: '₹2999', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/5-Awv989rODpF9xaLy.webp' },
                    { name: 'Sharara Stitching', price: '₹2499', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/3-AVLaxaJPQzsX6yN4.webp' },
                    { name: 'Gharara Stitching', price: '₹2499', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/4-mk3J4JDlGDuP7qNO.webp' },
                    { name: 'Gown Stitching', price: '₹2499', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/9-AzGNMNeE7Kc2ZR1a.webp' },
                    { name: 'Lehenga Stitching', price: '₹2499', img: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/A1a5e9NEzDC5pQ7Q/7-Aq2JGJv1qBHKvLWP.webp' },
                ].map((s) => (
                    <button key={s.name} onClick={() => navigate('/services')} className="flex flex-col items-center gap-3 text-center p-4 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border border-primary/5 group">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center overflow-hidden border-2 border-primary/10 shadow-md group-hover:shadow-lg transition-shadow">
                            <img src={s.img} alt={s.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-semibold text-primary leading-tight">{s.name}</p>
                            <p className="text-xs font-medium text-secondary">{s.price}/-</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>

        {/* Featured Lehengas */}
        <div className="px-4">
            <div className="flex justify-between items-end mb-4">
                <h2 className="text-2xl font-sans font-extrabold text-primary leading-tight"><span className="text-[#8B1823]">Featured</span> <span className="text-black">Lehengas</span></h2>
                <button onClick={() => navigate('/gallery')} className="text-xs font-bold text-secondary uppercase tracking-wider">View All</button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                 {[
                    { name: "Red Marwar Lehenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1181,fit=crop/A1a5e9NEzDC5pQ7Q/red-marwar-lehenga-9nsII8AWdW0m92Qk.webp" },
                    { name: "Noor Lehenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1124,fit=crop/A1a5e9NEzDC5pQ7Q/noor-lehenga-CfOV3s7BZ7DTp4iJ.webp" },
                    { name: "Wandering Block Lahenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1148,fit=crop/A1a5e9NEzDC5pQ7Q/wandering-block-lahenga-9I55tJXR60ev7dpn.webp" },
                    { name: "Surmaya Lehenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1150,fit=crop/A1a5e9NEzDC5pQ7Q/surmaya-lehenga-4wqJCXTEl3jhxrD6.webp" },
                    { name: "Meera Pink Lehenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1143,fit=crop/A1a5e9NEzDC5pQ7Q/meera-pink-lehenga-DviEhXrPEdvgDfOU.webp" },
                    { name: "Kadamba Tree Lehenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1162,fit=crop/A1a5e9NEzDC5pQ7Q/kadamba-tree-lehenga-MOINgW5Bt8iOnnND.webp" },
                    { name: "Pink Rose Lehenga", tag: "Zardozi Work", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1124,fit=crop/A1a5e9NEzDC5pQ7Q/pink-rose-lehenga-emDDaQN0Mu87vs7K.webp" },
                    { name: "City of Jodha Lehenga", tag: "Hand Embroidery", img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1124,fit=crop/A1a5e9NEzDC5pQ7Q/city-of-jodha-lehenga-dZGgsxfNOp7bGRuu.webp" }
                 ].map((item, i) => (
                    <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 hover:-translate-y-2 border border-primary/5 group cursor-pointer" onClick={() => navigate('/gallery')}>
                        <div className="aspect-[3/4] overflow-hidden relative">
                             <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} />
                             <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200 shadow-lg hover:shadow-xl">
                                <span className="material-symbols-outlined text-lg">favorite_border</span>
                             </button>
                        </div>
                        <div className="p-4 space-y-2">
                            <h3 className="font-bold text-primary text-base leading-tight">{item.name}</h3>
                            <p className="text-sm text-secondary font-medium">{item.tag}</p>
                        </div>
                    </div>
                 ))}
            </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4">
             <div className="bg-primary text-background rounded-2xl p-6 flex items-center justify-between shadow-xl shadow-primary/20 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                    <h3 className="text-2xl font-sans font-extrabold mb-2 leading-tight">Book Appointment</h3>
                    <p className="text-white/90 text-base font-medium mb-6 leading-relaxed">Expert measurements at your doorstep.</p>
                    <button onClick={() => navigate('/book')} className="bg-secondary text-primary px-5 py-2.5 rounded-lg text-sm font-bold shadow-lg active:scale-95 transition-transform">
                        Book Now
                    </button>
                </div>
                <div className="flex flex-col gap-2">
                    <button onClick={() => navigate('/services')} className="bg-white text-primary px-4 py-2 rounded-lg text-sm font-bold shadow-sm">View Services</button>
                    <span className="material-symbols-outlined text-6xl text-white/10 relative z-10">design_services</span>
                </div>
             </div>
        </div>
        
        {/* Latest Blouse Designs */}
         <div className="px-4">
            <h2 className="text-2xl font-sans font-extrabold text-primary leading-tight mb-6"><span className="text-[#8B1823]">Trending</span> <span className="text-black">Blouse Designs</span></h2>
            <div className="lg:grid lg:grid-cols-3 lg:gap-4 flex gap-4 overflow-x-auto no-scrollbar pb-4 lg:overflow-visible lg:flex-none">
                {[1,2,3].map((_, i) => (
                    <div key={i} className="lg:min-w-0 min-w-[160px] rounded-2xl overflow-hidden relative shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                         <img src={`https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=750,fit=crop/A1a5e9NEzDC5pQ7Q/5-YBgbj337MOHZoOox.webp`} className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300" alt="Blouse Design" />
                         <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-8">
                            <p className="text-white font-bold text-sm leading-tight">Silk & Brocade</p>
                            
                         </div>
                    </div>
                ))}
            </div>
        </div>

    </div>
  );
};

export default Home;