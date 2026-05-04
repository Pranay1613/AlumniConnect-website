import { useState } from 'react';
import { Search, MapPin, GraduationCap, Github, Linkedin, ExternalLink, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const ALUMNI_DATA = [
  {
    id: 1,
    name: "Alex Rivera",
    batch: "2018",
    role: "Senior Software Engineer",
    company: "Google",
    location: "Mountain View, CA",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    skills: ["React", "Go", "Cloud"]
  },
  {
    id: 2,
    name: "Sarah Chen",
    batch: "2020",
    role: "Product Designer",
    company: "Airbnb",
    location: "Brooklyn, NY",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    skills: ["UIGC", "Figma", "Research"]
  },
  {
    id: 3,
    name: "Marcus Johnson",
    batch: "2015",
    role: "Engineering Manager",
    company: "Stripe",
    location: "Remote",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    skills: ["Leadership", "Payments", "Scaling"]
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    batch: "2019",
    role: "Data Scientist",
    company: "Tesla",
    location: "Austin, TX",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200",
    skills: ["Python", "ML", "Physics"]
  },
  {
    id: 5,
    name: "David Kim",
    batch: "2021",
    role: "Frontend Developer",
    company: "Vercel",
    location: "Seoul, KR",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    skills: ["Next.js", "Tailwind", "Vite"]
  },
  {
    id: 6,
    name: "Maya Patel",
    batch: "2017",
    role: "UX Researcher",
    company: "Microsoft",
    location: "Seattle, WA",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    skills: ["Design Ethics", "Psychology"]
  }
];

export default function Directory() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAlumni = ALUMNI_DATA.filter(alumnus => 
    alumnus.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alumnus.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alumnus.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alumnus.batch.includes(searchTerm)
  );

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tight">Alumni Directory</h1>
          <p className="text-gray-500 text-lg">Browse {ALUMNI_DATA.length} graduates from University Excellence.</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12 max-w-2xl group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
            <Search size={22} />
          </div>
          <input 
            type="text" 
            id="alumni-search"
            placeholder="Search by name, role, company or batch year..."
            className="w-full pl-14 pr-6 py-5 bg-white border border-gray-200 rounded-3xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all text-lg shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Results Grid */}
        {filteredAlumni.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAlumni.map((alumnus) => (
              <Link id={`alumnus-card-${alumnus.id}`} to="/profile" key={alumnus.id} className="apple-card p-8 group">
                <div className="flex items-start gap-6">
                  <img 
                    src={alumnus.avatar} 
                    alt={alumnus.name}
                    className="w-20 h-20 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{alumnus.name}</h3>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                      <GraduationCap size={16} /> <span>Class of {alumnus.batch}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-gray-600 uppercase tracking-widest text-[10px] font-bold">
                    <Briefcase size={14} className="text-gray-400" />
                    <span>{alumnus.role} @ {alumnus.company}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-xs">
                    <MapPin size={14} />
                    <span>{alumnus.location}</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {alumnus.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-widest flex items-center gap-1 group-hover:text-blue-600">
                    View profile <ExternalLink size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 italic text-gray-400 text-xl font-display">
            No alumni found matching "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
}
