import { User, MapPin, GraduationCap, Link as LinkIcon, Linkedin, Twitter, Github, Award, Book } from 'lucide-react';

export default function Profile() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Cover Header */}
      <div className="h-64 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-32 pb-20 relative z-10">
        <div className="apple-card p-10">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300"
              alt="Alex Rivera"
              className="w-48 h-48 rounded-[40px] object-cover ring-8 ring-white shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="flex-1 pt-4">
              <h1 className="text-5xl font-display font-bold mb-2 tracking-tight italic">Alex Rivera</h1>
              <p className="text-xl text-blue-600 font-bold mb-6 italic">Senior Software Engineer @ Google</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <GraduationCap className="text-gray-300" size={20} />
                  <span>BS Computer Science, Class of 2018</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <MapPin className="text-gray-300" size={20} />
                  <span>San Francisco, California</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="apple-button h-12 px-8 flex items-center gap-2 text-xs uppercase tracking-widest">Connect</button>
                <button className="px-8 h-12 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center gap-2 text-xs uppercase tracking-widest">Message</button>
              </div>
            </div>
          </div>
          
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-gray-100 pt-16">
            <div className="col-span-2 space-y-16">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-3 mb-8 italic uppercase tracking-tight">
                  <User size={24} className="text-blue-500" /> About Me
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Passionate technologist with over 7 years of experience in distributed systems and high-scale cloud infrastructure. I currently lead the core networking team at Google Cloud. Always looking to mentor young graduates and help with career transitions into Big Tech.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold flex items-center gap-3 mb-8 italic uppercase tracking-tight">
                  <Award size={24} className="text-orange-500" /> Achievement Highlights
                </h2>
                <ul className="space-y-6">
                  <li className="flex gap-6">
                    <div className="w-12 h-12 shrink-0 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                      <Award size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg italic">Engineering Excellence Award</h4>
                      <p className="text-gray-400 text-sm">Google · 2024</p>
                    </div>
                  </li>
                  <li className="flex gap-6">
                    <div className="w-12 h-12 shrink-0 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                      <Book size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg italic">Published "Cloud Scale Patterns"</h4>
                      <p className="text-gray-400 text-sm">O'Reilly Media · 2022</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-16">
              <div>
                <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-8 border-b border-gray-100 pb-4">Social Presence</h3>
                <div className="space-y-4">
                  <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-blue-600 transition-colors p-3 hover:bg-white hover:shadow-sm rounded-2xl group">
                    <Linkedin size={20} className="text-gray-300 group-hover:text-blue-600" /> <span className="font-bold italic">LinkedIn</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-blue-400 transition-colors p-3 hover:bg-white hover:shadow-sm rounded-2xl group">
                    <Twitter size={20} className="text-gray-300 group-hover:text-blue-400" /> <span className="font-bold italic">Twitter</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-black transition-colors p-3 hover:bg-white hover:shadow-sm rounded-2xl group">
                    <Github size={20} className="text-gray-300 group-hover:text-black" /> <span className="font-bold italic">GitHub</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-orange-500 transition-colors p-3 hover:bg-white hover:shadow-sm rounded-2xl group">
                    <LinkIcon size={20} className="text-gray-300 group-hover:text-orange-500" /> <span className="font-bold italic">Website</span>
                  </a>
                </div>
              </div>

              <div className="apple-card p-8 bg-blue-50 border-blue-100 italic">
                <h4 className="font-bold text-blue-900 mb-2">Available for Mentorship</h4>
                <p className="text-sm text-blue-700 leading-relaxed">
                  I dedicate 2 hours every week for coffee chats with current students and recent graduates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
