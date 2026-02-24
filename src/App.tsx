/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  ShieldCheck, 
  MapPin, 
  Users, 
  Info, 
  Briefcase, 
  Phone, 
  Mail, 
  ChevronRight, 
  Menu, 
  X, 
  Factory, 
  Zap, 
  HardHat, 
  Container, 
  ArrowRight,
  CheckCircle2,
  Globe,
  BarChart3,
  Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Page = 'home' | 'about' | 'services' | 'infrastructure' | 'geographic' | 'safety' | 'contact' | 'rfq';

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; id: Page }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Infrastructure', id: 'infrastructure' },
    { label: 'Geographic', id: 'geographic' },
    { label: 'Safety', id: 'safety' },
    { label: 'Submit RFQ', id: 'rfq' },
    { label: 'About Us', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy-900 py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setPage('home')}
        >
          <div className="bg-blue-600 p-2 rounded-sm group-hover:bg-blue-500 transition-colors">
            <Truck className="text-white w-6 h-6" />
          </div>
          <div>
            <span className="text-white font-display font-bold text-xl tracking-tighter block leading-none">MK CARGO</span>
            <span className="text-blue-400 text-[10px] font-bold tracking-[0.2em] uppercase">Logistics</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`nav-link uppercase tracking-widest text-[11px] ${currentPage === item.id ? 'text-blue-400' : 'text-white/80'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all"
          >
            Engage Team
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-navy-900 border-t border-white/10 lg:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left py-2 text-sm font-medium uppercase tracking-widest ${currentPage === item.id ? 'text-blue-400' : 'text-white/80'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => (
  <footer className="bg-navy-900 text-white pt-20 pb-10 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-sm">
            <Truck className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">MK CARGO LOGISTICS</span>
        </div>
        <p className="text-white/60 text-sm leading-relaxed">
          Structured industrial logistics supporting mining, energy, and manufacturing corridors across South Africa.
        </p>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
            <Globe className="w-4 h-4" />
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
            <Users className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6 text-blue-400">Quick Links</h4>
        <ul className="space-y-4 text-sm text-white/60">
          <li><button onClick={() => setPage('services')} className="hover:text-white transition-colors">Industrial Services</button></li>
          <li><button onClick={() => setPage('geographic')} className="hover:text-white transition-colors">Regional Footprint</button></li>
          <li><button onClick={() => setPage('safety')} className="hover:text-white transition-colors">Safety & Compliance</button></li>
          <li><button onClick={() => setPage('rfq')} className="hover:text-white transition-colors">Submit RFQ Portal</button></li>
          <li><button onClick={() => setPage('about')} className="hover:text-white transition-colors">About Our Governance</button></li>
        </ul>
      </div>

      <div>
        <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6 text-blue-400">Contact</h4>
        <ul className="space-y-4 text-sm text-white/60">
          <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-blue-400" /> +27 (0) 12 345 6789</li>
          <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-blue-400" /> operations@mkcargo.co.za</li>
          <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-blue-400 mt-1" /> Mpumalanga Operational Base, South Africa</li>
        </ul>
      </div>

      <div>
        <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6 text-blue-400">Newsletter</h4>
        <p className="text-xs text-white/50 mb-4 italic">Receive operational updates and industry insights.</p>
        <div className="flex gap-2">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-600"
          />
          <button className="bg-blue-600 p-2"><ArrowRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/40">
      <p>© 2026 MK CARGO LOGISTICS. ALL RIGHTS RESERVED.</p>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        <a href="#" className="hover:text-white transition-colors">Compliance</a>
      </div>
    </div>
  </footer>
);

// --- Page Content ---

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div className="animate-in fade-in duration-700">
    {/* Hero */}
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
          alt="Industrial Logistics" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy-900/80"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-6 border-l-2 border-blue-600 pl-4">
            Industrial Logistics Institution
          </span>
          <h1 className="text-5xl md:text-7xl text-white mb-8 leading-[1.1]">
            Industrial Logistics.<br />
            <span className="text-blue-500">Structured Reliability.</span><br />
            Regional Strength.
          </h1>
          <p className="text-xl text-white/70 mb-10 leading-relaxed font-light">
            Supporting mining, energy, refinery, and industrial manufacturing corridors across Mpumalanga, North West, and Gauteng.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setPage('contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2"
            >
              Engage Our Logistics Team <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setPage('services')}
              className="border border-white/20 hover:bg-white/10 text-white px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all"
            >
              View Our Services
            </button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* The Intersection */}
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl mb-8 text-navy-900">The Intersection of Operational Excellence</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Logistics is not secondary — it is operational infrastructure. At MK Cargo, we operate at the critical junction where supply chains meet production schedules.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Factory className="w-5 h-5" />, title: 'Mining Supply Chains' },
                { icon: <Zap className="w-5 h-5" />, title: 'Power Generation' },
                { icon: <Briefcase className="w-5 h-5" />, title: 'Machinery Movement' },
                { icon: <Container className="w-5 h-5" />, title: 'Mobile Infrastructure' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-industrial-gray border-l-4 border-blue-600">
                  <div className="text-blue-600">{item.icon}</div>
                  <span className="font-bold text-sm uppercase tracking-wider text-navy-900">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000" 
              alt="Industrial Machinery" 
              className="rounded-sm shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-navy-900 p-8 text-white hidden md:block max-w-xs">
              <p className="text-sm italic font-light opacity-80">"Delays impact production. Equipment mishandling leads to financial loss. We eliminate the risk."</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Regional Focus */}
    <section className="section-padding bg-industrial-gray">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-navy-900 mb-4">Strategic Regional Focus</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: 'Mpumalanga', 
              subtitle: 'Mining & Energy Corridor', 
              desc: 'Primary focus on coal logistics and power station support infrastructure.',
              img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=600'
            },
            { 
              title: 'North West', 
              subtitle: 'Chrome & Platinum Mining', 
              desc: 'Specialized machinery transport and bulk cargo movement for the mining belt.',
              img: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600'
            },
            { 
              title: 'Gauteng', 
              subtitle: 'Industrial & Refinery Support', 
              desc: 'B2B distribution and refinery logistics for the industrial heartland.',
              img: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=600'
            }
          ].map((region, i) => (
            <div key={i} className="bg-white group overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="h-48 overflow-hidden">
                <img 
                  src={region.img} 
                  alt={region.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl text-navy-900 mb-1">{region.title}</h3>
                <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">{region.subtitle}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{region.desc}</p>
                <button onClick={() => setPage('geographic')} className="text-navy-900 text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-blue-600 transition-colors">
                  Explore Corridor <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Value Statement */}
    <section className="py-24 bg-navy-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 skew-x-12 translate-x-1/2"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-4xl mb-8">Logistics as Operational Infrastructure</h2>
          <p className="text-xl text-white/70 leading-relaxed mb-12">
            We understand that in industrial environments, logistics is not a commodity service—it is a critical link in the production chain. Our structured approach ensures that your operations never stall due to logistical informality.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">99.8%</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50">Reliability Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50">Operational Readiness</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">100%</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50">Compliance Record</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">0</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50">Safety Incidents</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const AboutPage = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <section className="pt-40 pb-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Institution</span>
        <h1 className="text-5xl md:text-6xl mb-8">Governance & Leadership</h1>
        <div className="w-24 h-1 bg-blue-600"></div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-3xl text-navy-900 mb-8">Company Profile</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            MK Cargo Logistics is a professionally structured industrial transport company specializing in cargo movement and machinery handling. We were built as a structured industrial logistics institution, not a temporary operator.
          </p>
          <p className="text-slate-600 leading-relaxed mb-10">
            Our focus is on the mining, energy, and refinery sectors of South Africa, where precision and reliability are non-negotiable. We operate with an institutional mindset, ensuring that every load is handled with the discipline required by high-stakes industrial environments.
          </p>
          
          <h3 className="text-xl text-navy-900 mb-6 uppercase tracking-widest font-bold">Leadership Principles</h3>
          <div className="space-y-4">
            {[
              { title: 'Reliability Over Volume', desc: 'We prioritize the integrity of our service over the scale of our operations.' },
              { title: 'Structure Over Informality', desc: 'Every process is documented, audited, and executed with precision.' },
              { title: 'Partnership Over Transactions', desc: 'We integrate with our clients as a long-term operational partner.' }
            ].map((p, i) => (
              <div key={i} className="flex gap-4 p-6 bg-industrial-gray">
                <div className="w-1 h-full bg-blue-600"></div>
                <div>
                  <h4 className="font-bold text-navy-900 text-sm uppercase tracking-wider mb-1">{p.title}</h4>
                  <p className="text-xs text-slate-500">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-12">
          <div className="bg-navy-900 p-12 text-white">
            <h3 className="text-2xl mb-8 text-blue-400">Core Values</h3>
            <div className="grid grid-cols-2 gap-8">
              {['Integrity', 'Reliability', 'Safety', 'Accountability', 'Discipline', 'Partnership'].map((v, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span className="font-medium tracking-wide">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800" 
            alt="Corporate Leadership" 
            className="w-full h-80 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  </div>
);

const ServicesPage = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <section className="pt-40 pb-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Capabilities</span>
        <h1 className="text-5xl md:text-6xl mb-8">Integrated Industrial Solutions</h1>
        <div className="w-24 h-1 bg-blue-600"></div>
      </div>
    </section>

    <section className="section-padding bg-industrial-gray">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: 'Mining Logistics',
            icon: <Factory className="w-8 h-8" />,
            desc: 'Specialized transport for coal (Mpumalanga) and chrome/platinum (North West) mining operations.',
            highlights: ['Bulk commodity transport', 'Mine site delivery', 'Pit-to-port solutions'],
            img: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=600'
          },
          {
            title: 'Power & Energy Support',
            icon: <Zap className="w-8 h-8" />,
            desc: 'Critical logistical support for power generation facilities and energy infrastructure projects.',
            highlights: ['Fuel supply logistics', 'Component transport', 'Maintenance support'],
            img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=600'
          },
          {
            title: 'Machinery & Plant Equipment',
            icon: <Briefcase className="w-8 h-8" />,
            desc: 'Heavy-lift and specialized transport for industrial machinery and plant equipment.',
            highlights: ['Abnormal load handling', 'Rigging & placement', 'Site-to-site relocation'],
            img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600'
          },
          {
            title: 'Steel & Manufacturing',
            icon: <Building2 className="w-8 h-8" />,
            desc: 'Reliable transport for the steel industry and large-scale manufacturing entities.',
            highlights: ['Raw material delivery', 'Finished product distribution', 'Just-in-time logistics'],
            img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600'
          },
          {
            title: 'B2B Regional Distribution',
            icon: <Truck className="w-8 h-8" />,
            desc: 'Structured distribution networks for industrial B2B clients across regional corridors.',
            highlights: ['Scheduled deliveries', 'Inventory movement', 'Multi-point distribution'],
            img: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=600'
          }
        ].map((service, i) => (
          <div key={i} className="bg-white group overflow-hidden shadow-sm border-b-4 border-transparent hover:border-blue-600 transition-all duration-500">
            <div className="h-48 overflow-hidden relative">
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-navy-900/20 transition-colors"></div>
              <div className="absolute top-4 left-4 bg-blue-600 p-3 text-white">
                {service.icon}
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-xl text-navy-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
              <ul className="space-y-2">
                {service.highlights.map((h, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wider">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const InfrastructurePage = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <section className="pt-40 pb-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Beyond Transport</span>
        <h1 className="text-5xl md:text-6xl mb-8">Mobile Infrastructure Deployment</h1>
        <div className="w-24 h-1 bg-blue-600"></div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl text-navy-900 mb-8">Integrated Site Solutions</h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              We provide a unique advantage by combining transport expertise with infrastructure deployment. Our mobile infrastructure division supports remote industrial zones with essential site facilities.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Mobile Toilets', icon: <Users className="w-5 h-5" />, desc: 'Sanitation solutions for remote sites and construction zones.' },
                { title: 'Storage Containers', icon: <Container className="w-5 h-5" />, desc: 'Secure on-site storage for equipment and materials.' },
                { title: 'Mobile Offices', icon: <Building2 className="w-5 h-5" />, desc: 'Fully equipped workspace solutions for site management.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 bg-industrial-gray border-l-4 border-blue-600">
                  <div className="bg-navy-900 p-3 text-white h-fit">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-navy-900 uppercase tracking-wider mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1517089596392-db215233441b?auto=format&fit=crop&q=80&w=600" 
              alt="Site Infrastructure" 
              className="w-full h-full object-cover rounded-sm"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1590486803833-ffc47535c6fe?auto=format&fit=crop&q=80&w=600" 
              alt="Construction Site" 
              className="w-full h-full object-cover rounded-sm mt-8"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="bg-navy-900 p-12 text-white text-center">
          <h3 className="text-2xl mb-6">Target Sectors for Deployment</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {['Mining Sites', 'Construction Projects', 'Power Plants', 'Remote Industrial Zones'].map((s, i) => (
              <div key={i} className="px-8 py-4 border border-white/10 bg-white/5 uppercase tracking-[0.2em] text-xs font-bold">
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

const GeographicPage = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <section className="pt-40 pb-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Corridor Strategy</span>
        <h1 className="text-5xl md:text-6xl mb-8">Strategic Industrial Coverage</h1>
        <div className="w-24 h-1 bg-blue-600"></div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          {[
            { 
              title: 'Mpumalanga', 
              focus: 'Primary Focus', 
              desc: 'Coal & Power Generation. Our deepest operational footprint aligned with major energy corridors.',
              color: 'bg-blue-600'
            },
            { 
              title: 'North West', 
              focus: 'Secondary Focus', 
              desc: 'Chrome & Platinum Mining. Specialized support for the western mining belt.',
              color: 'bg-navy-800'
            },
            { 
              title: 'Gauteng', 
              focus: 'Extension', 
              desc: 'Refinery & Manufacturing. Industrial support for the petrochemical and manufacturing hub.',
              color: 'bg-slate-600'
            }
          ].map((corridor, i) => (
            <div key={i} className="p-10 border border-industrial-gray bg-industrial-gray/30">
              <div className={`w-12 h-1 ${corridor.color} mb-6`}></div>
              <h3 className="text-2xl text-navy-900 mb-2">{corridor.title}</h3>
              <span className="text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-6 block">{corridor.focus}</span>
              <p className="text-slate-600 text-sm leading-relaxed">{corridor.desc}</p>
            </div>
          ))}
        </div>

        <div className="relative h-[500px] bg-navy-900 flex items-center justify-center overflow-hidden group">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
              alt="Map Background" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 text-center px-6">
            <MapPin className="w-16 h-16 text-blue-500 mx-auto mb-6 animate-bounce" />
            <h3 className="text-3xl text-white mb-4">Depth Over Overextension</h3>
            <p className="text-white/60 max-w-xl mx-auto leading-relaxed">
              Our strategy is built on regional strength over national dilution. By focusing on specific industrial corridors, we provide a level of service depth that broad-market operators cannot match.
            </p>
          </div>
          {/* Visual Map Placeholders */}
          <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-blue-500 rounded-full animate-ping"></div>
          <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-blue-500 rounded-full animate-ping delay-700"></div>
          <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-blue-500 rounded-full animate-ping delay-1000"></div>
        </div>
      </div>
    </section>
  </div>
);

const SafetyPage = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <section className="pt-40 pb-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Risk Management</span>
        <h1 className="text-5xl md:text-6xl mb-8">Safety, Compliance & Risk</h1>
        <div className="w-24 h-1 bg-blue-600"></div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {[
          { title: 'Safety Culture', icon: <ShieldCheck className="w-6 h-6" />, desc: 'A zero-harm mindset integrated into every operational layer.' },
          { title: 'Fleet Readiness', icon: <Truck className="w-6 h-6" />, desc: 'Rigorous preventative maintenance schedules exceeding industry standards.' },
          { title: 'Regulatory Alignment', icon: <Globe className="w-6 h-6" />, desc: 'Full compliance with South African transport laws and industrial regulations.' },
          { title: 'Load Securing Standards', icon: <Container className="w-6 h-6" />, desc: 'Advanced weight distribution and securing protocols for complex cargo.' },
          { title: 'Incident Preparedness', icon: <Zap className="w-6 h-6" />, desc: 'Comprehensive risk management and rapid-response incident protocols.' },
          { title: 'Asset Protection', icon: <Briefcase className="w-6 h-6" />, desc: 'Extensive insurance coverage and commitment to asset integrity.' }
        ].map((item, i) => (
          <div key={i} className="flex gap-6 p-8 bg-industrial-gray hover:bg-white hover:shadow-xl transition-all duration-300 border-t-2 border-transparent hover:border-blue-600">
            <div className="text-blue-600">{item.icon}</div>
            <div>
              <h4 className="font-bold text-navy-900 uppercase tracking-wider mb-2">{item.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="py-20 bg-navy-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-2xl mb-8">Procurement-Ready Infrastructure</h3>
        <p className="text-white/60 leading-relaxed italic">
          "Our compliance-driven approach ensures that we meet the stringent safety and governance requirements of South Africa's leading mining houses and state-owned enterprises."
        </p>
      </div>
    </section>
  </div>
);

const RFQPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<{ [key: string]: File[] }>({});

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const invalidFiles = selectedFiles.filter(f => !['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes((f as File).type));
      
      if (invalidFiles.length > 0) {
        alert('Invalid file type. Only PDF and DOCX are allowed.');
        return;
      }
      
      setFiles(prev => ({ ...prev, [key]: selectedFiles }));
    }
  };

  if (submitted) {
    return (
      <div className="pt-40 pb-20 bg-white min-h-screen flex items-center justify-center animate-in zoom-in duration-500">
        <div className="max-w-xl w-full mx-6 p-12 bg-industrial-gray border-t-8 border-blue-600 text-center shadow-2xl">
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl text-navy-900 mb-4">RFQ Submitted Successfully</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Your Request for Quotation has been securely logged in our procurement system. A dedicated logistics architect will review your specifications and contact you within 24 hours.
          </p>
          <div className="text-xs text-slate-400 uppercase tracking-widest mb-8">Reference ID: RFQ-{Math.floor(Math.random() * 1000000)}</div>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-navy-900 text-white px-10 py-4 font-bold uppercase tracking-widest text-sm"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero */}
      <section className="pt-40 pb-20 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1200" 
            alt="Logistics Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Procurement Portal</span>
          <h1 className="text-5xl md:text-6xl mb-6">Submit a Request for Quotation (RFQ)</h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed mb-10">
            Structured logistics begins with structured requests. Procurement teams can securely submit detailed transport specifications for institutional review.
          </p>
          <div className="w-24 h-1 bg-blue-600 mb-10"></div>
          <button 
            onClick={() => document.getElementById('rfq-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all"
          >
            SUBMIT YOUR RFQ
          </button>
        </div>
      </section>

      {/* Form Section */}
      <section id="rfq-form" className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl text-navy-900 mb-2">Request for Quotation</h2>
            <p className="text-slate-500">Structured industrial logistics solutions tailored to your operational requirements.</p>
          </div>

          <form className="space-y-16" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            {/* Section 1: Company Details */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 border-b border-industrial-gray pb-4">
                <div className="w-8 h-8 bg-navy-900 text-white flex items-center justify-center font-bold text-sm">01</div>
                <h3 className="text-xl text-navy-900 uppercase tracking-widest font-bold">Company Details</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Company Name *</label>
                  <input required type="text" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="Legal Entity Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Contact Person *</label>
                  <input required type="text" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="Full Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Email Address *</label>
                  <input required type="email" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="corporate@email.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Phone Number *</label>
                  <input required type="tel" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="+27 (0) 00 000 0000" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Industry Sector *</label>
                  <select required className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors bg-white">
                    <option value="">Select Sector</option>
                    <option>Mining</option>
                    <option>Energy & Power</option>
                    <option>Refinery & Petrochemical</option>
                    <option>Engineering</option>
                    <option>Manufacturing</option>
                    <option>Construction</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Service Requirements */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 border-b border-industrial-gray pb-4">
                <div className="w-8 h-8 bg-navy-900 text-white flex items-center justify-center font-bold text-sm">02</div>
                <h3 className="text-xl text-navy-900 uppercase tracking-widest font-bold">Service Requirements</h3>
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Service Type (Select all that apply) *</label>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      'Mining Logistics',
                      'Machinery & Equipment Transport',
                      'Power & Energy Sector Support',
                      'Steel & Manufacturing Logistics',
                      'Mobile Infrastructure Deployment'
                    ].map((service, i) => (
                      <label key={i} className="flex items-center gap-3 p-4 bg-industrial-gray cursor-pointer hover:bg-blue-50 transition-colors">
                        <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                        <span className="text-xs font-medium text-navy-900">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Cargo Description *</label>
                  <textarea required rows={3} className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors resize-none" placeholder="Detailed description of goods/equipment to be moved"></textarea>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Estimated Load Weight (kg) *</label>
                    <div className="flex items-center gap-2">
                      <input required type="number" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="0.00" />
                      <span className="text-xs font-bold text-slate-400">KG</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Special Handling Requirements</label>
                    <textarea rows={1} className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors resize-none" placeholder="Fragile, hazardous, abnormal size, etc."></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Route & Schedule */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 border-b border-industrial-gray pb-4">
                <div className="w-8 h-8 bg-navy-900 text-white flex items-center justify-center font-bold text-sm">03</div>
                <h3 className="text-xl text-navy-900 uppercase tracking-widest font-bold">Route & Schedule</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Origin Location *</label>
                  <input required type="text" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="City, Province or Site Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Destination Location *</label>
                  <input required type="text" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" placeholder="City, Province or Site Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Preferred Start Date *</label>
                  <input required type="date" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Estimated Delivery Deadline *</label>
                  <input required type="date" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Urgency Level *</label>
                  <div className="flex flex-wrap gap-6">
                    {[
                      { label: 'Standard', sub: '3–5 days', val: 'standard' },
                      { label: 'Priority', sub: '1–2 days', val: 'priority' },
                      { label: 'Emergency', sub: '24-hour response', val: 'emergency' }
                    ].map((level, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer group">
                        <input required type="radio" name="urgency" value={level.val} className="w-4 h-4 accent-blue-600" />
                        <div>
                          <span className="text-sm font-bold text-navy-900 block leading-none">{level.label}</span>
                          <span className="text-[10px] text-slate-400 uppercase tracking-tighter">{level.sub}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Compliance & Documentation */}
            <div className="space-y-8">
              <div className="flex items-center gap-4 border-b border-industrial-gray pb-4">
                <div className="w-8 h-8 bg-navy-900 text-white flex items-center justify-center font-bold text-sm">04</div>
                <h3 className="text-xl text-navy-900 uppercase tracking-widest font-bold">Compliance & Documentation</h3>
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Compliance Requirements</label>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      'Site Safety Clearance Required',
                      'Hazardous Materials Handling',
                      'Insurance Certificate Required',
                      'Mining Site Induction Required',
                      'Weight Restriction Compliance',
                      'Environmental Compliance Required'
                    ].map((req, i) => (
                      <label key={i} className="flex items-center gap-3 p-4 border border-industrial-gray cursor-pointer hover:border-blue-600 transition-colors">
                        <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                        <span className="text-[11px] font-medium text-navy-900 leading-tight">{req}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Load Specifications (PDF, DOCX) *</label>
                    <div className="relative border-2 border-dashed border-industrial-gray p-8 text-center hover:border-blue-600 transition-colors">
                      <input required type="file" accept=".pdf,.docx" onChange={(e) => handleFileChange(e, 'specs')} className="absolute inset-0 opacity-0 cursor-pointer" />
                      <div className="text-slate-400">
                        <ArrowRight className="w-6 h-6 mx-auto mb-2 rotate-90" />
                        <p className="text-xs font-bold uppercase tracking-widest">Click to Upload</p>
                        <p className="text-[10px] mt-1">{files['specs'] ? files['specs'][0].name : 'Load drawings or spec sheets'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Supporting Documents (Multiple)</label>
                    <div className="relative border-2 border-dashed border-industrial-gray p-8 text-center hover:border-blue-600 transition-colors">
                      <input type="file" multiple accept=".pdf,.docx" onChange={(e) => handleFileChange(e, 'support')} className="absolute inset-0 opacity-0 cursor-pointer" />
                      <div className="text-slate-400">
                        <ArrowRight className="w-6 h-6 mx-auto mb-2 rotate-90" />
                        <p className="text-xs font-bold uppercase tracking-widest">Click to Upload</p>
                        <p className="text-[10px] mt-1">{files['support'] ? `${files['support'].length} files selected` : 'BOQ, technical drawings, safety docs'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 5: Declaration */}
            <div className="space-y-8 pt-8 border-t border-industrial-gray">
              <label className="flex items-start gap-4 cursor-pointer group">
                <input required type="checkbox" className="w-5 h-5 mt-1 accent-blue-600" />
                <span className="text-sm text-slate-600 leading-relaxed">
                  I confirm that the information provided in this Request for Quotation is accurate and complete to the best of my knowledge. I understand that MK Cargo Logistics will process this data in accordance with industrial data protection standards.
                </span>
              </label>
              <button type="submit" className="w-full bg-navy-900 hover:bg-navy-800 text-white py-6 font-bold uppercase tracking-[0.3em] text-sm transition-all shadow-xl flex items-center justify-center gap-4">
                Submit RFQ Securely <ShieldCheck className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

const ContactPage = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <section className="pt-40 pb-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <span className="text-blue-400 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Get In Touch</span>
        <h1 className="text-5xl md:text-6xl mb-8">Client Segments & Contact</h1>
        <div className="w-24 h-1 bg-blue-600"></div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl text-navy-900 mb-8">Who We Serve</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {[
                'Mining Houses',
                'Energy Utilities',
                'Petrochemical Entities',
                'Engineering Contractors',
                'Industrial Manufacturers',
                'Commercial B2B Clients'
              ].map((segment, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-industrial-gray">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-navy-900">{segment}</span>
                </div>
              ))}
            </div>
            <div className="bg-blue-600 p-10 text-white">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-4">Regional Operational Base</h3>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                Our primary operational hub is strategically located in Mpumalanga to serve the coal and energy heartland of South Africa.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4" /> +27 (0) 12 345 6789</div>
                <div className="flex items-center gap-3 text-sm"><Mail className="w-4 h-4" /> operations@mkcargo.co.za</div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl text-navy-900 mb-8">Engage Our Team</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Full Name</label>
                  <input type="text" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Company</label>
                  <input type="text" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Email Address</label>
                <input type="email" className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Service Required</label>
                <select className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors bg-white">
                  <option>Mining Logistics</option>
                  <option>Power & Energy Support</option>
                  <option>Machinery Transport</option>
                  <option>Infrastructure Deployment</option>
                  <option>Other Industrial Support</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Operational Requirements</label>
                <textarea rows={4} className="w-full border-b border-slate-300 py-2 focus:outline-none focus:border-blue-600 transition-colors resize-none"></textarea>
              </div>
              <button className="w-full bg-navy-900 hover:bg-navy-800 text-white py-4 font-bold uppercase tracking-widest text-sm transition-all">
                Submit Operational Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
);

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage />;
      case 'infrastructure': return <InfrastructurePage />;
      case 'geographic': return <GeographicPage />;
      case 'safety': return <SafetyPage />;
      case 'rfq': return <RFQPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={page} setPage={setPage} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}
