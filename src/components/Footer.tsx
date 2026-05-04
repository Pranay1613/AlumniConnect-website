import { GraduationCap, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={18} />
            </div>
            <span className="text-lg font-display font-bold tracking-tight">AlumniConnect</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Connecting batchmates, industry leaders, and future pioneers. Built for the community, by the community.
          </p>
        </div>
        
        <div>
          <h4 className="font-display font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-blue-600 transition-colors">How it works</a></li>
            <li><a href="/directory" className="hover:text-blue-600 transition-colors">Directory</a></li>
            <li><a href="/jobs" className="hover:text-blue-600 transition-colors">Jobs Board</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="/contact" className="hover:text-blue-600 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Social</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
              <Linkedin size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 uppercase tracking-widest">
        <span>© 2026 AlumniConnect Platform. All rights reserved.</span>
        <span>Designed with ♥ for Alumni everywhere.</span>
      </div>
    </footer>
  );
}
