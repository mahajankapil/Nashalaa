import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    if(phone.length >= 10) {
        navigate('/home');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-main p-6 relative overflow-hidden">
       {/* Decorative Background Elements */}
       <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
       <div className="absolute top-40 -left-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full z-10">
        <div className="mb-10 text-center">
             <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
                <span className="material-symbols-outlined text-3xl">lock</span>
             </div>
            <h1 className="text-3xl font-sans font-bold text-primary mb-2">Welcome Back</h1>
            <p className="text-text-muted">Enter your mobile number to start your luxury journey.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-primary ml-1">Phone Number</label>
            <div className="flex items-center bg-white border border-primary/20 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-secondary/50 transition-all shadow-sm">
              <div className="px-4 py-4 bg-primary/5 border-r border-primary/10 text-primary font-medium">
                +91
              </div>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98765 43210"
                className="flex-1 px-4 py-4 bg-transparent border-none outline-none text-lg placeholder:text-text-muted/40 font-medium"
                maxLength={10}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-xl shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            <span>Get OTP</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-text-muted leading-relaxed">
          By continuing, you agree to our <a href="#" className="text-primary underline decoration-primary/30">Terms of Service</a> & <a href="#" className="text-primary underline decoration-primary/30">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};

export default Login;