import { Link } from 'react-router-dom';
import { ArrowRight, Users, Briefcase, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-8"
            >
              <Award size={14} /> Reconnect with your legacy
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tight mb-8"
            >
              Connecting <br /> <span className="text-blue-600">Alumni</span> Together.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-500 leading-relaxed max-w-xl mb-12"
            >
              The exclusive network for former students of University Excellence. Reconnect with batchmates, find career opportunities, and give back to the next generation.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link id="hero-join" to="/register" className="apple-button flex items-center gap-2 text-lg">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link id="hero-directory" to="/directory" className="px-8 py-4 bg-white border border-gray-200 text-gray-900 font-medium rounded-2xl hover:bg-gray-50 transition-all text-lg">
                Browse Directory
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -z-10 opacity-10">
          <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="300" fill="url(#paint0_radial)" />
            <defs>
              <radialGradient id="paint0_radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(300 300) rotate(90) scale(300)">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-20 italic">Designed for meaningful connections.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Users size={32} />,
                title: "Alumni Directory",
                desc: "Find and filter friends from your graduating class and department with our modern directory."
              },
              {
                icon: <Briefcase size={32} />,
                title: "Career Hub",
                desc: "Access exclusive job listings that aren't on LinkedIn. From internships to Executive leadership."
              },
              {
                icon: <Award size={32} />,
                title: "Mentorship",
                desc: "Schedule 1-on-1 coffee chats and mentor junior students to help them find their career path."
              }
            ].map((f, i) => (
              <div id={`feature-${i}`} key={i} className="apple-card p-10 group">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Members", value: "12,000+" },
              { label: "Successful Jobs", value: "4,500" },
              { label: "Countries", value: "45" },
              { label: "Events Yearly", value: "120" }
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-6xl font-display font-bold text-blue-600 mb-2">{s.value}</div>
                <div className="text-xs uppercase tracking-widest font-bold text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="apple-card bg-blue-600 text-white p-12 md:p-24 text-center overflow-hidden relative">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to reconnect?</h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12">
                Join thousands of alumni already sharing their journeys, mentorship, and opportunities.
              </p>
              <Link id="cta-join" to="/register" className="inline-flex h-16 items-center px-10 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-100 transition-all text-lg">
                Join the Network
              </Link>
            </div>
            {/* Background blur decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
