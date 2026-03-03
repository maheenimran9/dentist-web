import { 
  Stethoscope, 
  ShieldCheck, 
  Clock, 
  Award, 
  Smile, 
  Zap, 
  ChevronRight, 
  Star,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { motion } from 'motion/react';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-dental-blue rounded-xl flex items-center justify-center text-white">
            <Stethoscope size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-800">Lumina<span className="text-dental-blue">Dental</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-dental-blue transition-colors">Home</a>
          <a href="#services" className="hover:text-dental-blue transition-colors">Services</a>
          <a href="#about" className="hover:text-dental-blue transition-colors">About Us</a>
          <a href="#doctors" className="hover:text-dental-blue transition-colors">Doctors</a>
          <a href="#cta" className="bg-dental-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-lg shadow-dental-blue/20">
            Book Appointment
          </a>
        </div>

        <div className="md:hidden">
          <button className="p-2 text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -z-10 rounded-l-[100px] hidden lg:block" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dental-blue/10 text-dental-blue text-sm font-semibold mb-6">
            <ShieldCheck size={16} />
            <span>Top Rated Dental Clinic in New York</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900 mb-6">
            Get Ready For Your <span className="text-dental-blue">Best Ever</span> Dental Experience
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            We combine advanced technology with a gentle touch to give you the smile you've always dreamed of. Your comfort is our top priority.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#cta" className="bg-dental-blue text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-dental-blue/20 flex items-center gap-2">
              Book Appointment <ChevronRight size={20} />
            </a>
            <a href="#services" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
              Our Services
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  className="w-12 h-12 rounded-full border-4 border-white object-cover"
                  referrerPolicy="no-referrer"
                  alt="Patient"
                />
              ))}
            </div>
            <div>
              <div className="flex text-amber-400 mb-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm font-medium text-slate-600">Trusted by 2,000+ Happy Patients</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
              alt="Happy Patient" 
              className="w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Stats */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                <Smile size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">99%</p>
                <p className="text-sm text-slate-500 font-medium">Satisfaction Rate</p>
              </div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">15 Min</p>
                <p className="text-sm text-slate-500 font-medium">Avg. Wait Time</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const TrustSignals = () => (
  <section className="py-12 border-y border-slate-100 bg-slate-50/50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Partnered with Leading Healthcare Providers</p>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
        {['Aetna', 'Cigna', 'MetLife', 'Delta Dental', 'UnitedHealthcare'].map((brand) => (
          <div key={brand} className="text-2xl font-bold text-slate-400">{brand}</div>
        ))}
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    { title: 'Orthodontics', desc: 'Straighten your teeth with modern braces and clear aligners.', icon: <Zap className="text-blue-500" /> },
    { title: 'Root Canal', desc: 'Painless treatment to save your natural teeth from infection.', icon: <Stethoscope className="text-emerald-500" /> },
    { title: 'Teeth Whitening', desc: 'Professional whitening for a brighter, more confident smile.', icon: <Smile className="text-amber-500" /> },
    { title: 'Dental Implants', desc: 'Permanent solution for missing teeth that look and feel natural.', icon: <ShieldCheck className="text-indigo-500" /> },
    { title: 'Oral Surgery', desc: 'Expert surgical care for complex dental and facial conditions.', icon: <Award className="text-rose-500" /> },
    { title: 'Pediatric Dentistry', desc: 'Gentle and fun dental care specifically for our young patients.', icon: <Star className="text-purple-500" /> },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-dental-blue font-bold tracking-widest uppercase text-sm mb-4">Our Specialties</h2>
        <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-16">Comprehensive Dental Care</h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] bg-slate-50 border border-slate-100 text-left hover:bg-white hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">{s.desc}</p>
              <a href="#" className="inline-flex items-center gap-2 text-dental-blue font-bold text-sm hover:gap-3 transition-all">
                Learn More <ChevronRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedDoctor = () => (
  <section id="doctors" className="py-24 bg-slate-50 rounded-[60px] mx-4 lg:mx-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <div className="relative">
          <div className="rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://plus.unsplash.com/premium_photo-1661766718556-13c2efac1388?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Dr. Sarah Mitchell" 
              className="w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-dental-blue p-8 rounded-[40px] text-white shadow-2xl max-w-xs">
            <p className="text-4xl font-bold mb-1">15+</p>
            <p className="text-sm font-medium opacity-90">Years of Clinical Excellence in Cosmetic Dentistry</p>
          </div>
        </div>

        <div>
          <h2 className="text-dental-blue font-bold tracking-widest uppercase text-sm mb-4">Lead Specialist</h2>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">Meet Dr. Sarah Mitchell</h3>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Dr. Mitchell is a world-renowned expert in cosmetic and restorative dentistry. She has dedicated her career to helping patients achieve their perfect smiles using the latest minimally invasive techniques.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              'Doctor of Dental Surgery (DDS) from Harvard University',
              'Board Certified in Cosmetic Dentistry',
              'Recipient of the "Top Dentist" Award 2023',
              'Member of American Academy of Cosmetic Dentistry'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-slate-700 font-medium">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={14} />
                </div>
                {item}
              </li>
            ))}
          </ul>

          <a href="#cta" className="inline-block bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">
            Book a Consultation
          </a>
        </div>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-dental-blue font-bold tracking-widest uppercase text-sm mb-4">Our Specialists</h2>
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900">Meet Our Expert Team</h3>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            name: 'Dr. James Wilson',
            role: 'Orthodontist',
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=1000',
            desc: 'Expert in Invisalign and modern braces with 10+ years experience.'
          },
          {
            name: 'Dr. Elena Rodriguez',
            role: 'Pediatric Dentist',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=1000',
            desc: 'Specializes in gentle dental care for children and adolescents.'
          },
          {
            name: 'Dr. Michael Chen',
            role: 'Oral Surgeon',
            image: 'https://images.unsplash.com/photo-1712215544003-af10130f8eb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D',
            desc: 'Specialist in dental implants and complex oral surgical procedures.'
          }
        ].map((doc, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white p-6 rounded-[40px] shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
          >
            <div className="rounded-[30px] overflow-hidden mb-6 h-64">
              <img 
                src={doc.image} 
                alt={doc.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-1">{doc.name}</h4>
            <p className="text-dental-blue font-semibold text-sm mb-4">{doc.role}</p>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">{doc.desc}</p>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-dental-blue hover:text-white transition-all"><Twitter size={16} /></button>
              <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-dental-blue hover:text-white transition-all"><Facebook size={16} /></button>
              <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-dental-blue hover:text-white transition-all"><Instagram size={16} /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-dental-blue rounded-xl flex items-center justify-center text-white">
              <Stethoscope size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-800">Lumina<span className="text-dental-blue">Dental</span></span>
          </div>
          <p className="text-slate-500 leading-relaxed mb-8">
            Providing premium dental care with a focus on patient comfort and advanced technology. Your smile is our passion.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-dental-blue hover:text-white transition-all"><Instagram size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-dental-blue hover:text-white transition-all"><Facebook size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-dental-blue hover:text-white transition-all"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-500 font-medium">
            <li><a href="#" className="hover:text-dental-blue transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-dental-blue transition-colors">Our Services</a></li>
            <li><a href="#" className="hover:text-dental-blue transition-colors">Meet the Doctors</a></li>
            <li><a href="#" className="hover:text-dental-blue transition-colors">Patient Stories</a></li>
            <li><a href="#" className="hover:text-dental-blue transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-6">Contact Info</h4>
          <ul className="space-y-6 text-slate-500 font-medium">
            <li className="flex gap-4">
              <MapPin className="text-dental-blue flex-shrink-0" size={20} />
              <span>123 Medical Plaza, Suite 400<br />New York, NY 10001</span>
            </li>
            <li className="flex gap-4">
              <Phone className="text-dental-blue flex-shrink-0" size={20} />
              <span>+1 (212) 555-0123</span>
            </li>
            <li className="flex gap-4">
              <Mail className="text-dental-blue flex-shrink-0" size={20} />
              <span>hello@luminadental.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-6">Opening Hours</h4>
          <ul className="space-y-4 text-slate-500 font-medium">
            <li className="flex justify-between">
              <span>Mon - Fri:</span>
              <span className="text-slate-900">8:00 AM - 7:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday:</span>
              <span className="text-slate-900">9:00 AM - 4:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday:</span>
              <span className="text-dental-blue font-bold">Emergency Only</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-100 text-center text-slate-400 text-sm font-medium">
        <p>&copy; {new Date().getFullYear()} Designed Developed and Deployed by Maheen.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-dental-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustSignals />
        <Services />
        <FeaturedDoctor />
        
        {/* CTA Section */}
        <section id="cta" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-dental-blue rounded-[60px] p-12 lg:p-24 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
              </div>
              <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-8 relative z-10">Ready to Transform Your Smile?</h2>
              <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto relative z-10">
                Join thousands of happy patients who have found their confidence at Lumina Dental. Book your consultation today.
              </p>
              <div className="flex flex-wrap justify-center gap-6 relative z-10">
                <a href="#cta" className="bg-white text-dental-blue px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all shadow-2xl">
                  Book Appointment Now
                </a>
                <a href="mailto:hello@luminadental.com" className="bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all">
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
