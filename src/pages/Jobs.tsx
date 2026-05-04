import { useState, FormEvent } from 'react';
import { Search, Briefcase, MapPin, DollarSign, PlusCircle } from 'lucide-react';

const JOBS_DATA = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "Linear",
    location: "Remote, Global",
    salary: "$140k - $190k",
    type: "Full-time",
    posted: "2 days ago",
    logoBg: "bg-indigo-600"
  },
  {
    id: 2,
    title: "Fullstack Engineer",
    company: "Railway",
    location: "San Francisco, CA",
    salary: "$160k - $220k",
    type: "On-site",
    posted: "5 hours ago",
    logoBg: "bg-purple-600"
  },
  {
    id: 3,
    title: "Growth Marketing Lead",
    company: "Oyster",
    location: "London, UK",
    salary: "£70k - £95k",
    type: "Remote",
    posted: "1 week ago",
    logoBg: "bg-blue-200"
  },
  {
    id: 4,
    title: "iOS Developer",
    company: "Instagram",
    location: "Menlo Park, CA",
    salary: "$180k - $250k",
    type: "Contract",
    posted: "3 days ago",
    logoBg: "bg-pink-600"
  }
];

export default function Jobs() {
  const [showForm, setShowForm] = useState(false);

  const handlePostJob = (e: FormEvent) => {
    e.preventDefault();
    alert("Success! Your job posting has been submitted for review by the Alumni Board.");
    setShowForm(false);
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
          <div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tight">Career Hub</h1>
            <p className="text-gray-500 text-lg italic">Exclusive opportunities shared by fellow Alumni.</p>
          </div>
          <button 
            id="btn-post-job-toggle"
            onClick={() => setShowForm(!showForm)} 
            className="apple-button flex items-center gap-2 h-14"
          >
            <PlusCircle size={20} /> Post Opportunity
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <div className="apple-card max-w-lg w-full p-10 relative overflow-hidden">
              <h2 className="text-3xl font-bold mb-8">Post a new job</h2>
              <form onSubmit={handlePostJob} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Job Title</label>
                  <input type="text" required placeholder="e.g. Lead Designer" className="apple-input" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Company</label>
                    <input type="text" required placeholder="Apple" className="apple-input" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Location</label>
                    <input type="text" required placeholder="Remote" className="apple-input" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">External Link</label>
                  <input type="url" required placeholder="https://careers.example.com/job" className="apple-input" />
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" id="btn-job-submit" className="apple-button flex-1 h-14">Post for Review</button>
                  <button 
                    id="btn-job-cancel"
                    type="button" 
                    onClick={() => setShowForm(false)} 
                    className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all h-14"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6">
          {JOBS_DATA.map((job) => (
            <div id={`job-card-${job.id}`} key={job.id} className="apple-card p-8 flex flex-col md:flex-row items-center gap-8 group cursor-pointer">
              <div className={`w-20 h-20 ${job.logoBg} rounded-3xl shrink-0 flex items-center justify-center text-white font-bold text-2xl`}>
                {job.company.charAt(0)}
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition-colors italic tracking-tight">{job.title}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-gray-400 uppercase tracking-widest text-[10px] font-bold">
                  <div className="flex items-center gap-2">
                    <Briefcase size={12} /> {job.company}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={12} /> {job.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign size={12} /> {job.salary}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end gap-3">
                <span className="px-4 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {job.type}
                </span>
                <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                  Posted {job.posted}
                </span>
              </div>
              <div className="w-full md:w-auto pt-6 md:pt-0 md:pl-6 md:border-l border-gray-100">
                <button className="w-full md:w-auto h-12 px-8 bg-black text-white font-bold rounded-xl hover:bg-blue-600 transition-all uppercase tracking-widest text-[10px]">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
