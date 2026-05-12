import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageCircle, ChevronRight, Star, Quote, CheckCircle2, Menu, X, Calendar, Activity, Heart, ShieldCheck, UserCheck } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import clinicalRoom from '../assets/clinical-room.jpg';
import heroImage from '../assets/hero.jpg';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`short-screen-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center text-white">
            <Activity size={24} />
          </div>
          <div className="flex flex-col">
            <span className={`font-display font-bold leading-none ${isScrolled ? 'text-brand-dark' : 'text-brand-dark'}`}>DR. GUMEDE</span>
            <span className="text-[10px] tracking-widest uppercase text-brand-blue font-bold">Podiatrist</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={link.href === '#home' ? scrollToTop : undefined}
              className="text-sm font-medium text-brand-dark/70 hover:text-brand-blue transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a href="#booking" className="bg-brand-blue text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-dark transition-all shadow-lg shadow-brand-blue/20">
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="xl:hidden text-brand-dark p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-6 px-4 flex flex-col gap-4 xl:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-brand-dark p-2"
              onClick={link.href === '#home' ? scrollToTop : () => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            className="bg-brand-blue text-white text-center py-4 rounded-xl font-bold mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Appointment
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="nest-hero relative flex items-center pt-24 pb-16 min-[960px]:min-h-screen min-[960px]:pt-20 overflow-hidden medical-gradient">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-blue/3 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="nest-hero-grid grid min-[960px]:grid-cols-2 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-bold uppercase tracking-wider mb-6">
              <Calendar size={16} />
              Appointment-Based Consultations
            </div>
            <h1 className="nest-hero-title text-4xl sm:text-5xl min-[960px]:text-[3.6rem] lg:text-7xl font-bold text-brand-dark leading-[1.05] sm:leading-[1.1] mb-6">
              Professional Podiatry Care in <span className="text-brand-blue">Musgrave, Durban</span>
            </h1>
            <p className="nest-hero-copy text-lg sm:text-xl text-brand-gray mb-8 md:mb-10 leading-relaxed max-w-xl">
              Specialized treatment for ingrown toenails, heel pain, diabetic foot care, nail disorders, and overall foot health. Experience premium care tailored to your comfort.
            </p>
            <div className="nest-hero-actions flex flex-col sm:flex-row gap-4">
              <a href="#booking" className="nest-hero-button flex items-center justify-center gap-2 bg-brand-blue text-white px-6 md:px-8 py-4 rounded-full text-base md:text-lg font-bold hover:bg-brand-dark transition-all shadow-xl shadow-brand-blue/20 group">
                Book Appointment
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="https://wa.me/27712345678" target="_blank" rel="noreferrer" className="nest-hero-button flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 md:px-8 py-4 rounded-full text-base md:text-lg font-bold hover:opacity-90 transition-all shadow-xl shadow-green-500/20">
                <MessageCircle size={22} />
                WhatsApp Us
              </a>
            </div>
            <div className="nest-hero-rating mt-10 md:mt-12 flex items-center gap-4 sm:gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Patient" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <p className="font-semibold text-brand-dark">500+ Happy Patients in Durban</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="nest-hero-visual relative block max-w-xl mx-auto min-[960px]:max-w-none"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage} 
                alt="Dr. Gumede Portrait" 
                className="nest-hero-image w-full h-[360px] sm:h-[420px] lg:h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
            </div>
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="nest-hero-card absolute -bottom-5 left-4 min-[960px]:-left-4 lg:-bottom-6 lg:-left-6 bg-white p-4 lg:p-6 rounded-2xl shadow-xl z-20 flex items-center gap-3 lg:gap-4 max-w-[240px] lg:max-w-xs"
            >
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="font-bold text-brand-dark">Certified Specialist</p>
                <p className="text-xs lg:text-sm text-brand-gray">Reg. Podiatrist (SA)</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid min-[960px]:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 min-[960px]:order-1">
             <div className="relative">
                <div className="absolute inset-0 bg-brand-blue rounded-[2.5rem] rotate-3 -z-10 translate-x-4 translate-y-4 opacity-5" />
                <img 
                  src={clinicalRoom} 
                  alt="Clinical Consultation Room" 
                  className="rounded-[2rem] shadow-xl w-full aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
          <div className="order-1 min-[960px]:order-2">
            <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">About the Practice</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-6">Personalized Patient Care in a Comfortable Environment</h2>
            <div className="space-y-4 text-base lg:text-lg text-brand-gray leading-relaxed">
              <p>
                Welcome to the practice of Dr. Gumede, a registered Podiatrist dedicated to providing exceptional foot health services to the Musgrave community and greater Durban area.
              </p>
              <p>
                We believe that foot health is the foundation of your overall well-being. Our practice focuses on delivering professional, appointment-based consultations in a serene and modern environment designed for patient comfort.
              </p>
              <p>
                Whether you are dealing with chronic pain or require routine foot maintenance, our patient-focused approach ensures you receive a treatment plan that fits your unique lifestyle and needs.
              </p>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 gap-4 lg:gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Heart size={20} />
                </div>
                <span className="font-semibold text-brand-dark">Patient-First</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-semibold text-brand-dark">Advanced Tech</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Ingrown Toenail Treatment",
      description: "Professional, pain-free minor surgical and non-surgical procedures for permanent relief.",
      icon: <Activity className="w-8 h-8" />,
    },
    {
      title: "Diabetic Foot Care",
      description: "Vital assessments and regular care to prevent complications for diabetic patients.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
    {
      title: "Corn & Callus Removal",
      description: "Safe and effective mechanical debridement for immediate comfort and skin health.",
      icon: <Heart className="w-8 h-8" />,
    },
    {
      title: "Heel Pain Treatment",
      description: "Comprehensive management of plantar fasciitis and other biomechanical heel issues.",
      icon: <UserCheck className="w-8 h-8" />,
    },
    {
      title: "Nail Disorders",
      description: "Treatment for fungal infections, thickened nails, and other nail-related conditions.",
      icon: <Calendar className="w-8 h-8" />,
    },
    {
      title: "General Foot Assessments",
      description: "Full check-ups including biomechanical scans to ensure optimal gait and health.",
      icon: <Activity className="w-8 h-8" />,
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark">Professional Podiatry Services</h2>
        <p className="text-brand-gray mt-4 max-w-2xl mx-auto">Providing a wide range of specialized treatments using modern medical techniques to keep you moving comfortably.</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -10 }}
            className="bg-white p-10 rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col items-start text-left"
          >
            <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-8">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-4">{service.title}</h3>
            <p className="text-brand-gray leading-relaxed">{service.description}</p>
            <a href="#booking" className="mt-8 text-brand-blue font-bold flex items-center gap-2 group cursor-pointer">
              Learn More
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: "Professional Care", desc: "Registered and highly experienced podiatrist expertise.", icon: <ShieldCheck /> },
    { title: "Personalized Treatment", desc: "Every patient receives a care plan tailored to their needs.", icon: <UserCheck /> },
    { title: "Comfortable Environment", desc: "A modern, calm dental-style clinical space in Musgrave.", icon: <Heart /> },
    { title: "Musgrave Location", desc: "Easily accessible with convenient parking for patients.", icon: <MapPin /> },
    { title: "Appointment-Based", desc: "Reduced waiting times with dedicated focused time.", icon: <Clock /> },
    { title: "Patient-Focused", desc: "We listen and prioritize your comfort every step of the way.", icon: <Activity /> },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark rounded-[2rem] lg:rounded-[3rem] p-8 md:p-10 lg:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-[100px]" />
          <div className="relative z-10 grid min-[960px]:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">The Value We Offer</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">Why Patients Choose Our Practice</h2>
              <p className="text-white/70 text-lg leading-relaxed mb-10">
                We combine clinical excellence with a warm approach to ensure you feel cared for from the moment you step through our doors.
              </p>
              <a href="#booking" className="inline-block bg-brand-blue text-white px-8 lg:px-10 py-4 rounded-full font-bold hover:shadow-2xl hover:shadow-brand-blue/30 transition-all">
                Book a Consultation
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex flex-col gap-3">
                  <div className="text-brand-blue w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg">
                    {reason.icon}
                  </div>
                  <h4 className="font-bold text-lg">{reason.title}</h4>
                  <p className="text-sm text-white/50">{reason.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ConditionsSection = () => {
  const conditions = [
    { title: "Plantar Fasciitis", before: "Sharp morning heel pain and stiffness.", after: "Full pain-free mobility and comfort." },
    { title: "Ingrown Nails", before: "Inflammation, swelling, and sharp pain.", after: "Professional removal and clean healing." },
    { title: "Diabetic Ulcers", before: "Potential complications and infections.", after: "Stabilized healing and preventive care." },
    { title: "Nail Fungi", before: "Discolored and brittle nail texture.", after: "Clear, healthy nail regrowth and health." },
  ];

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">Treatment Outcomes</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">Conditions We Treat</h2>
        <p className="text-brand-gray max-w-2xl mx-auto">See the transformation from discomfort to health through our professional clinical treatments.</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
        {conditions.map((item, idx) => (
          <div key={idx} className="bg-brand-light p-8 rounded-3xl border border-gray-100 flex flex-col gap-6">
             <h3 className="text-xl font-bold text-brand-dark flex items-center gap-2">
                <CheckCircle2 className="text-brand-blue" size={20} />
                {item.title}
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-red-100">
                   <p className="text-[10px] uppercase font-bold text-red-500 mb-2">Before Treatment</p>
                   <p className="text-sm text-brand-gray">{item.before}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-green-100">
                   <p className="text-[10px] uppercase font-bold text-green-500 mb-2">After Care</p>
                   <p className="text-sm text-brand-gray">{item.after}</p>
                </div>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      text: "I struggled with an ingrown toenail for months and received professional, effective treatment from Vuyisile. The relief was immediate.",
      name: "Sipho Mkhize",
      rating: 5,
    },
    {
      text: "The consultation was professional, clean, and very comfortable. I felt heard and the diagnosis was explained clearly.",
      name: "Sarah Johnstone",
      rating: 5,
    },
    {
      text: "The care and attention to detail were exceptional. My diabetic foot assessment was thorough and gave me peace of mind.",
      name: "Ahmed Moosa",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">Patient Stories</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark">What Our Patients Say</h2>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 text-left">
        {reviews.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between"
          >
            <div>
              <Quote className="text-brand-blue opacity-20 mb-6" size={40} />
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating)].map((_, i) => <Star key={i} size={16} className="text-yellow-500 fill-current" />)}
              </div>
              <p className="text-brand-gray text-lg italic mb-8">"{item.text}"</p>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-brand-blue/10 rounded-full flex items-center justify-center font-bold text-brand-blue">
                 {item.name[0]}
               </div>
               <div>
                  <p className="font-bold text-brand-dark">{item.name}</p>
                  <p className="text-xs text-brand-gray">Verified Patient</p>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const BookingSection = () => {
  return (
    <section id="booking" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue rounded-[2rem] lg:rounded-[3rem] p-8 md:p-12 lg:p-16 text-white text-center relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Book Your Appointment Today</h2>
            <p className="text-white/80 text-xl mb-12">Professional podiatry care tailored to your specific needs. Secure your slot now.</p>
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/20">
                  <h3 className="text-2xl font-bold mb-6 text-left">Quick Inquiry</h3>
                  <form className="space-y-4 text-left">
                    <input type="text" placeholder="Full Name" className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 placeholder:text-white/60 focus:outline-none focus:ring-2 ring-white" />
                    <input type="tel" placeholder="Phone Number" className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 placeholder:text-white/60 focus:outline-none focus:ring-2 ring-white" />
                    <select className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ring-white appearance-none">
                      <option className="text-brand-dark" value="">Select Service</option>
                      <option className="text-brand-dark" value="ingrown">Ingrown Toenail</option>
                      <option className="text-brand-dark" value="diabetic">Diabetic Care</option>
                      <option className="text-brand-dark" value="heel">Heel Pain</option>
                      <option className="text-brand-dark" value="other">Other</option>
                    </select>
                    <button type="button" className="w-full bg-white text-brand-blue py-4 rounded-xl font-bold hover:bg-brand-light transition-colors shadow-lg">
                      Send Inquiry
                    </button>
                  </form>
               </div>
               <div className="flex flex-col justify-center gap-6 items-start text-left md:pl-10">
                  <a href="tel:+27311234567" className="flex items-center gap-4 group cursor-pointer w-full">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                      <Phone size={30} />
                    </div>
                    <div>
                      <p className="text-sm opacity-60">Call for Booking</p>
                      <p className="text-2xl font-bold text-white transition-opacity group-hover:opacity-80">+27 84 422 4481</p>
                    </div>
                  </a>
                  <a href="https://wa.me/27712345678" target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-pointer w-full">
                    <div className="w-16 h-16 rounded-2xl bg-[#25D366] flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-105 transition-transform">
                      <MessageCircle size={30} />
                    </div>
                    <div>
                      <p className="text-sm opacity-60">WhatsApp Booking</p>
                      <p className="text-2xl font-bold text-white transition-opacity group-hover:opacity-80">+27 84 422 4481</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Clock size={30} />
                    </div>
                    <div>
                      <p className="text-sm opacity-60">Appointment Hours</p>
                      <p className="text-xl font-bold">Mon - Fri: 08:30 - 16:30</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 lg:py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid min-[960px]:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">Find Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-8">Contact & Location</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-brand-blue mt-1" />
                <div className="text-lg">
                  <p className="font-bold text-brand-dark">Our Address</p>
                  <p className="text-brand-gray">123 Musgrave Road, Musgrave, Durban, 4001</p>
                  <p className="text-brand-gray">South Africa</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-brand-blue mt-1" />
                <div className="text-lg">
                  <p className="font-bold text-brand-dark">Email Support</p>
                  <a href="mailto:info@gumede-podiatrist.co.za" className="text-brand-blue hover:underline">info@gumede-podiatrist.co.za</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-brand-blue mt-1" />
                <div className="text-lg">
                  <p className="font-bold text-brand-dark">Contact Number</p>
                  <a href="tel:+27311234567" className="text-brand-gray hover:text-brand-blue transition-colors">+27 84 422 4481</a>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
                 <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
                    <Clock size={24} />
                 </div>
                 <p className="font-medium text-brand-dark">Patients are seen strictly by appointment only.</p>
              </div>
            </div>
          </div>
          <div className="h-[320px] md:h-full min-h-[320px] md:min-h-[400px] bg-gray-200 rounded-3xl overflow-hidden shadow-inner relative group border-8 border-white">
             {/* Map Placeholder */}
             <div className="absolute inset-0 flex items-center justify-center bg-brand-blue/5">
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <MapPin size={60} className="text-brand-blue mx-auto mb-4" />
                  <p className="font-bold text-brand-dark">Musgrave, Durban</p>
                  <p className="text-sm text-brand-gray">Click to open in Google Maps</p>
                </div>
             </div>
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13837.2889242!2d31.0!3d-29.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef701...!2sMusgrave%2C%20Durban!5e0!3m2!1sen!2sza!4v12345678"
               className="w-full h-full border-0 absolute inset-0 opacity-40 hover:opacity-100 transition-opacity duration-500"
               title="Clinic Location"
               loading="lazy"
               referrerPolicy="no-referrer"
             />
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
    const faqs = [
        { q: "Do you see medical aid patients?", a: "Yes, we accept major South African medical aids. We recommend checking with your provider specifically for podiatry benefits." },
        { q: "What should I bring to my first appointment?", a: "Please bring any current orthotics, your most frequently worn shoes, and a list of medications if applicable." },
        { q: "How long is a typical consultation?", a: "A standard initial assessment usually takes between 30 to 45 minutes." },
        { q: "Is there parking available?", a: "Yes, we have secure on-site parking for all our patients at our Musgrave location." },
    ];

    return (
        <section className="py-20 lg:py-24 bg-white border-t border-gray-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <span className="text-brand-blue font-bold uppercase tracking-widest text-sm mb-4 block">Help Center</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                {faqs.map((faq, idx) => (
                    <details key={idx} className="group bg-brand-light rounded-2xl p-6 cursor-pointer">
                        <summary className="font-bold text-lg flex items-center justify-between list-none">
                            {faq.q}
                            <ChevronRight className="group-open:rotate-90 transition-transform" />
                        </summary>
                        <p className="mt-4 text-brand-gray leading-relaxed">{faq.a}</p>
                    </details>
                ))}
            </div>
        </section>
    )
}

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-10 lg:gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-blue">
                <Activity size={28} />
              </div>
              <div>
                <span className="font-display font-bold text-xl block">DR. GUMEDE</span>
                <span className="text-xs tracking-widest uppercase text-brand-blue font-bold">Podiatrist</span>
              </div>
            </div>
            <p className="text-white/50 text-lg leading-relaxed max-w-sm mb-8">
              Professional podiatry care in Durban. Specialized treatment for all foot-related conditions with a focus on patient health and long-term recovery.
            </p>
            <div className="flex gap-4">
               {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer" />)}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#about" className="hover:text-brand-blue transition-colors">About Practice</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Specialized Services</a></li>
              <li><a href="#booking" className="hover:text-brand-blue transition-colors">Book Online</a></li>
              <li><a href="#contact" className="hover:text-brand-blue transition-colors">Find Location</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-white/60">
               <li><a href="#" className="hover:text-brand-blue transition-colors">Patient Portal</a></li>
               <li><a href="#" className="hover:text-brand-blue transition-colors">Billing Information</a></li>
               <li><a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-brand-blue transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Dr. Gumede Podiatrist. All Rights Reserved.</p>
          <p>Professional Podiatry Care in Durban</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/27712345678"
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="smart-display-wa fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:opacity-90 transition-opacity"
    >
      <MessageCircle size={32} />
    </motion.a>
  );
};

// --- Main App Export ---

export default function App() {
  return (
    <div className="relative selection:bg-brand-blue selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <ConditionsSection />
      <Testimonials />
      <BookingSection />
      <FAQ />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
