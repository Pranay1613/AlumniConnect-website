import { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Lock, LogIn, Github } from 'lucide-react';

export function Login() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Login logic would go here. In this demo, you're always welcome!");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-6 py-20">
      <div className="apple-card max-w-md w-full p-12 text-center group">
        <div className="w-16 h-16 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
          <GraduationCap size={32} />
        </div>
        <h1 className="text-4xl font-display font-bold mb-2 tracking-tight italic">Welcome back</h1>
        <p className="text-gray-400 text-sm mb-10 italic">Reconnect with your community</p>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Official ID / Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input type="email" required placeholder="alumnus@university.edu" className="apple-input pl-12" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input type="password" required placeholder="••••••••" className="apple-input pl-12" />
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-400 font-bold uppercase tracking-widest">
              <input type="checkbox" className="rounded border-gray-200 text-blue-600 focus:ring-blue-500" />
              <span>Remember me</span>
            </label>
            <a href="#" className="text-xs text-blue-600 font-bold uppercase tracking-widest">Forgot?</a>
          </div>
          <button id="login-submit" type="submit" className="apple-button w-full h-14 flex items-center justify-center gap-2">
            Log In <LogIn size={18} />
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-gray-100">
          <p className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-6 italic">Don't have an account?</p>
          <Link id="link-to-register" to="/register" className="text-blue-600 font-bold text-sm underline underline-offset-4">Register your batch</Link>
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Registration successful! Welcome to the AlumniConnect family.");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-6 py-20">
      <div className="apple-card max-w-xl w-full p-12 group">
        <div className="flex justify-between items-center mb-10">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <GraduationCap size={24} />
          </div>
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] bg-blue-50 px-3 py-1 rounded-full">New Account</p>
        </div>
        
        <h1 className="text-4xl font-display font-bold mb-2 tracking-tight italic">Join the network</h1>
        <p className="text-gray-400 text-sm mb-12 italic">Verify your alumni status to get started</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Full Name</label>
              <input type="text" required placeholder="Alex Rivera" className="apple-input" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Batch Year</label>
              <input type="number" required placeholder="2018" className="apple-input" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Official Email</label>
            <input type="email" required placeholder="alex@alumni.edu" className="apple-input" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Current Role (Optional)</label>
            <input type="text" placeholder="Senior Engineer @ Tech Co." className="apple-input" />
          </div>
          <div className="pt-4">
            <button id="register-submit" type="submit" className="apple-button w-full h-14 font-bold uppercase tracking-widest text-xs">
              Create My Account
            </button>
          </div>
        </form>

        <div className="mt-10 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-4">Or join with</p>
          <button className="w-full h-12 border border-gray-200 rounded-2xl flex items-center justify-center gap-3 font-bold text-gray-600 hover:bg-gray-50 transition-all text-xs uppercase tracking-widest">
            <Github size={18} /> LinkedIn Profile
          </button>
        </div>
      </div>
    </div>
  );
}
