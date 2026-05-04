import { FormEvent } from 'react';
import { GraduationCap, Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. Our community managers will get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="py-20 min-h-screen flex flex-col items-center justify-center bg-gray-50 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/3"></div>
      
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white mb-10 shadow-xl shadow-blue-200">
              <Mail size={32} />
            </div>
            <h1 className="text-6xl font-display font-bold mb-8 tracking-tight italic">Get in <span className="text-blue-600 underline underline-offset-8">touch.</span></h1>
            <p className="text-xl text-gray-500 mb-12 leading-relaxed">
              Have questions about registration, job postings, or events? Our team is here to help you get the most out of the AlumniConnect network.
            </p>

            <div className="space-y-8">
              <div id="contact-info-1" className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] mb-1">Email Support</div>
                  <div className="font-bold italic">hello@alumni-excellence.edu</div>
                </div>
              </div>
              <div id="contact-info-2" className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] mb-1">Call Us</div>
                  <div className="font-bold italic">+1 (555) 012-3456</div>
                </div>
              </div>
              <div id="contact-info-3" className="flex items-center gap-6 group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] mb-1">Global HQ</div>
                  <div className="font-bold italic">Building 42, University Avenue</div>
                </div>
              </div>
            </div>
          </div>

          <div className="apple-card p-12 relative overflow-hidden">
            <h3 className="text-2xl font-bold mb-8 italic uppercase tracking-tight">Send a quick note</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ml-1 text-gray-400">First Name</label>
                  <input type="text" required placeholder="John" className="apple-input" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ml-1 text-gray-400">Last Name</label>
                  <input type="text" required placeholder="Doe" className="apple-input" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ml-1 text-gray-400">Email Address</label>
                <input type="email" required placeholder="john@example.com" className="apple-input" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ml-1 text-gray-400">Your Message</label>
                <textarea required rows={4} placeholder="How can we help?" className="apple-input resize-none"></textarea>
              </div>
              <button id="contact-submit" type="submit" className="apple-button w-full h-16 flex items-center justify-center gap-3 text-lg">
                Send Message <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
