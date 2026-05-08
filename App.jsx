import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  BrainCircuit,
  Database,
  Code2,
  BarChart3,
  ChevronRight,
  Menu,
  X,
  PlayCircle,
  ExternalLink,
  Cpu,
  LineChart,
  MessageSquare,
  Briefcase,
  GraduationCap,
  Award
} from 'lucide-react';

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'EXPERIENCE', href: '#background' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-yellow-400 selection:text-black">
      {/* Inject custom styles for marquee animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          white-space: nowrap;
          animation: marquee 20s linear infinite;
        }
        .animate-marquee-reverse {
          display: inline-flex;
          white-space: nowrap;
          animation: marquee 20s linear infinite reverse;
        }
        .text-outline {
          -webkit-text-stroke: 1px black;
          color: transparent;
        }
      `}} />

      {/* Navigation */}
      <nav className="w-full bg-white z-50 border-b-2 border-black sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl leading-none">G</span>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">Ganesh.</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex flex-1 justify-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-black hover:text-yellow-500 transition-colors px-3 py-2 text-sm font-bold tracking-widest uppercase"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a href="mailto:ganeshchandankere017@gmail.com" className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm tracking-wider hover:bg-yellow-400 hover:text-black transition-all">
                HIRE ME
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-black p-2"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b-2 border-black absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block text-black font-black text-xl tracking-tight uppercase py-3 border-b border-gray-100"
                >
                  {link.name}
                </a>
              ))}
              <a href="mailto:ganeshchandankere017@gmail.com" className="block w-full text-center mt-6 bg-black text-white px-6 py-4 rounded-full font-bold uppercase">
                Hire Me
              </a>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-16 pb-12 overflow-hidden flex flex-col items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center relative z-10">
            <div className="flex flex-col items-center justify-center mb-4">
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <BrainCircuit size={48} className="text-yellow-400 hidden md:block" strokeWidth={2.5} />
                <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-none uppercase">
                  DATA <span className="text-yellow-400">&</span> AI
                </h1>
              </div>
              <div className="flex items-center gap-6 mt-4 flex-wrap justify-center">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none uppercase">
                  PORTFOLIO
                </h2>
                <a href="#projects" className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 md:px-8 md:py-4 rounded-full font-bold tracking-widest text-sm md:text-base border-2 border-transparent hover:border-black transition-all whitespace-nowrap">
                  <PlayCircle size={20} className="fill-black text-yellow-400" /> START EXPLORING
                </a>
              </div>
            </div>

            {/* Subtitle / Contact Strip */}
            <div className="flex flex-wrap justify-center gap-6 mt-12 mb-8 font-semibold text-sm tracking-widest uppercase">
              <a href="https://linkedin.com/in/ganesh017" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-yellow-500">
                <Linkedin size={18} /> LINKEDIN
              </a>
              <span className="hidden sm:inline">•</span>
              <a href="https://github.com/GaneshC-17" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-yellow-500">
                <Github size={18} /> GITHUB
              </a>
              <span className="hidden sm:inline">•</span>
              <a href="mailto:ganeshchandankere017@gmail.com" className="flex items-center gap-2 hover:text-yellow-500">
                <Mail size={18} /> ganeshchandankere017@gmail.com
              </a>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-2">
                <Phone size={18} /> +91 8431040264
              </span>
            </div>
          </div>

          {/* Marquee Bands */}
          <div className="w-full relative mt-12 rotate-[-2deg] scale-105 z-0">
            <div className="bg-black text-white py-4 overflow-hidden border-y-4 border-black">
              <div className="animate-marquee">
                {Array(20).fill("PYTHON • MACHINE LEARNING • SQL • DEEP LEARNING • ").map((text, i) => (
                  <span key={i} className="text-xl md:text-2xl font-black tracking-widest px-4">{text}</span>
                ))}
              </div>
            </div>
            <div className="bg-yellow-400 text-black py-3 overflow-hidden border-b-4 border-black mt-1">
              <div className="animate-marquee-reverse">
                {Array(20).fill("NLP • GENERATIVE AI • LANGCHAIN • TABLEAU • ").map((text, i) => (
                  <span key={i} className="text-lg md:text-xl font-black tracking-widest px-4">{text}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section (Supported By equivalent) */}
        <section className="py-12 border-b-2 border-gray-100">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-center md:text-left">
              <h3 className="font-bold tracking-widest uppercase mb-4 text-sm">Core Expertise</h3>
              <div className="flex gap-6 justify-center md:justify-start">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"><Code2 size={24} /></div>
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"><BrainCircuit size={24} /></div>
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"><Database size={24} /></div>
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center"><BarChart3 size={24} /></div>
              </div>
            </div>
            <div className="flex gap-12 md:gap-24 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-black tracking-tighter">15+</div>
                <div className="text-xs font-bold tracking-widest uppercase mt-2 text-gray-500">Tech Skills</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black tracking-tighter">AI</div>
                <div className="text-xs font-bold tracking-widest uppercase mt-2 text-gray-500">Specialization</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black tracking-tighter">100%</div>
                <div className="text-xs font-bold tracking-widest uppercase mt-2 text-gray-500">Dedication</div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Project */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-12">
            FEATURED PROJECT <br />FOR THIS WEEK
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image Placeholder */}
            <div className="bg-yellow-400 aspect-square md:aspect-[4/3] rounded-3xl flex flex-col items-center justify-center p-8 relative overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <BrainCircuit size={120} className="text-black opacity-20 absolute" />
              <Cpu size={80} className="text-black mb-6 relative z-10" />
              <h3 className="text-4xl font-black tracking-tighter text-center relative z-10 leading-none">BIFORSTONE<br />PIPELINE</h3>
            </div>

            {/* Content */}
            <div>
              <p className="text-sm font-bold tracking-widest text-gray-500 mb-4 uppercase">AI & NLP Project</p>
              <h3 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-6 uppercase">
                CONTEXTUAL AI PIPELINE FOR TALENT ACQUISITION
              </h3>
              <p className="text-lg font-medium leading-relaxed mb-8 border-l-4 border-yellow-400 pl-4">
                Designed and implemented a hybrid AI semantic screening system to improve talent acquisition processes through contextual candidate-job matching. Utilized Sentence-BERT embeddings and spaCy NER pipelines.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {['Python', 'SBERT', 'spaCy', 'Hugging Face'].map(tag => (
                  <span key={tag} className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">{tag}</span>
                ))}
              </div>

              <div className="flex gap-4">
                <a href="https://github.com/GaneshC-17" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-full font-bold tracking-widest text-sm border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_rgba(0,0,0,1)] transition-all uppercase">
                  <PlayCircle size={20} className="fill-black text-yellow-400" /> VIEW ON GITHUB
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Skills (Explore Categories style) */}
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t-2 border-gray-100">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-2">EXPLORE<br />CATEGORIES</h2>
              <p className="font-bold tracking-widest text-gray-500 uppercase">20+ Technologies</p>
            </div>
            <div className="hidden md:flex w-32 h-32 rounded-full border-2 border-black items-center justify-center relative spin-slow">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBpZD0iY3VydmUiIGZpbGw9InRyYW5zcGFyZW50IiBkPSJNMTAgNTBhNDAgNDAgMCAxIDAgODAgMGE0MCA0MCAwIDEgMC04MCAweiIvPjx0ZXh0IGZpbGw9ImJsYWNrIj48dGV4dFBhdGggaHJlZj0iI2N1cnZlIiBzdGFydE9mZnNldD0iMCI+VEVDSE5PTE9HWSBBUlNFTkFMICZidWxsOyBMTU1TICYgQUkgJmJ1bGw7PC90ZXh0UGF0aD48L3RleHQ+PC9zdmc+')] bg-contain animate-[spin_10s_linear_infinite]" />
              <Code2 size={32} className="text-black" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[200px]">
            {/* Item 1 */}
            <div className="col-span-2 row-span-2 bg-blue-500 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden group border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <BrainCircuit size={180} strokeWidth={1} className="absolute -top-10 -right-10 text-black opacity-20 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-3xl font-black tracking-tighter text-black uppercase relative z-10 mb-4">AI & Machine<br />Learning</h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {['Deep Learning', 'NLP', 'Generative AI', 'TensorFlow', 'Scikit-learn', 'LangChain'].map(s => <span key={s} className="bg-black text-white border-2 border-black px-3 py-1 rounded-full text-xs font-bold uppercase">{s}</span>)}
              </div>
            </div>

            {/* Item 2 */}
            <div className="bg-orange-500 rounded-3xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <Code2 size={48} className="text-black mb-4 group-hover:-translate-y-2 transition-transform" />
              <h3 className="text-xl font-black tracking-tighter text-black uppercase">Languages</h3>
              <p className="text-black font-bold mt-2 uppercase text-xs">Python • SQL • R</p>
            </div>

            {/* Item 3 */}
            <div className="bg-pink-500 rounded-3xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <Database size={48} className="text-black mb-4 group-hover:-translate-y-2 transition-transform" />
              <h3 className="text-xl font-black tracking-tighter text-black uppercase">Data Eng</h3>
              <p className="text-black font-bold mt-2 uppercase text-xs">ETL • Spark • Hadoop</p>
            </div>

            {/* Item 4 */}
            <div className="col-span-2 bg-yellow-400 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <LineChart size={80} className="absolute -right-4 top-1/2 -translate-y-1/2 text-black opacity-10" />
              <h3 className="text-2xl font-black tracking-tighter text-black uppercase mb-3">Analytics & Viz</h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {['Tableau', 'Power BI', 'Matplotlib', 'Seaborn', 'Stat Modeling'].map(s => <span key={s} className="bg-black text-white px-3 py-1 rounded-full text-xs font-bold uppercase">{s}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* About & Second Project (Our Leading Podcaster style) */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-5 order-2 lg:order-1">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-8">BUILDING AI<br />SOLUTIONS</h2>
              <p className="text-lg font-medium leading-relaxed mb-6 text-gray-700">
                I am an aspiring Data Science and AI Intern passionate about transforming raw data into intelligent, scalable applications. My expertise spans Python, Statistics, Machine Learning, and developing LLM-powered workflows using OpenAI APIs and LangChain.
              </p>
              <p className="text-lg font-medium leading-relaxed text-gray-700">
                I specialize in data pipelines, feature engineering, and crafting semantic search systems that solve real-world business challenges efficiently.
              </p>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 bg-black rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 bg-yellow-400 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
              <div className="absolute -left-10 -top-10 bg-pink-500 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

              <MessageSquare size={48} className="text-yellow-400 mb-6 relative z-10" />
              <p className="text-sm font-bold tracking-widest text-yellow-400 mb-4 uppercase">Independent Project</p>
              <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 uppercase leading-none">
                AI CHATBOT ASSISTANT
              </h3>
              <ul className="space-y-4 mb-8 relative z-10 font-medium">
                <li className="flex gap-3 items-start"><ChevronRight className="text-yellow-400 shrink-0 mt-1" size={20} /> Developed an AI-powered conversational assistant using OpenAI APIs and LangChain.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="text-yellow-400 shrink-0 mt-1" size={20} /> Implemented prompt engineering for contextual, high-quality responses.</li>
                <li className="flex gap-3 items-start"><ChevronRight className="text-yellow-400 shrink-0 mt-1" size={20} /> Engineered memory handling for seamless multi-turn communication.</li>
              </ul>
              <a href="https://github.com/GaneshC-17" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold tracking-widest text-sm hover:bg-yellow-400 transition-colors uppercase relative z-10">
                EXPLORE CODE <ExternalLink size={16} />
              </a>
            </div>

          </div>
        </section>

        {/* Start Journey Banner */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-yellow-400 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
            <div className="relative z-10 max-w-2xl text-center md:text-left mb-8 md:mb-0">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none mb-6">
                START YOUR DATA<br />JOURNEY WITH ME!
              </h2>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href="mailto:ganeshchandankere017@gmail.com" className="bg-black text-white px-8 py-4 rounded-full font-bold tracking-widest text-sm uppercase hover:bg-white hover:text-black hover:border-black border-2 border-transparent transition-colors">
                  CONTACT ME
                </a>
                <a href="https://linkedin.com/in/ganesh017" target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-black text-black px-8 py-4 rounded-full font-bold tracking-widest text-sm uppercase hover:bg-black hover:text-white transition-colors">
                  LINKEDIN
                </a>
              </div>
            </div>
            {/* Decorative Elements mimicking the image's vibrant style */}
            <div className="hidden md:block relative w-64 h-64">
              <div className="absolute inset-0 border-4 border-black rounded-full -left-8 bg-white/50"></div>
              <div className="absolute inset-0 border-4 border-black rounded-full left-8 top-8 bg-pink-500 flex items-center justify-center">
                <span className="font-black text-5xl uppercase text-outline">HIRE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Experience (Latest Episodes style) */}
        <section id="background" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t-2 border-gray-100 mt-12">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-12">BACKGROUND <br />& EXPERIENCE</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Card 1: Degree */}
            <div className="bg-black text-white rounded-2xl p-8 flex flex-col justify-between border-2 border-black hover:-translate-y-2 transition-transform duration-300">
              <div>
                <GraduationCap size={40} className="text-yellow-400 mb-6" />
                <p className="text-xs font-bold tracking-widest text-gray-400 mb-2 uppercase">Education</p>
                <h3 className="text-2xl font-black tracking-tighter uppercase leading-tight mb-4">Postgraduate<br />Degree</h3>
                <p className="font-medium text-sm text-gray-300 mb-6">Computer Science / Data Science @ RV Institute of Technology and Management (VTU)</p>
              </div>
              <div className="pt-4 border-t border-gray-800">
                <p className="text-xs font-bold uppercase text-yellow-400">Relevant Coursework</p>
              </div>
            </div>

            {/* Card 2: Certifications */}
            <div className="bg-black text-white rounded-2xl p-8 flex flex-col justify-between border-2 border-black hover:-translate-y-2 transition-transform duration-300">
              <div>
                <Award size={40} className="text-pink-500 mb-6" />
                <p className="text-xs font-bold tracking-widest text-gray-400 mb-2 uppercase">Certifications</p>
                <h3 className="text-2xl font-black tracking-tighter uppercase leading-tight mb-4">365 Data Science<br />Program</h3>
                <p className="font-medium text-sm text-gray-300 mb-6">Udemy program covering Python, Machine Learning Fundamentals, SQL, and Statistics.</p>
              </div>
              <div className="pt-4 border-t border-gray-800">
                <p className="text-xs font-bold uppercase text-pink-500">Continuous Learning</p>
              </div>
            </div>

            {/* Card 3: Experience */}
            <div className="bg-black text-white rounded-2xl p-8 flex flex-col justify-between border-2 border-black hover:-translate-y-2 transition-transform duration-300">
              <div>
                <Briefcase size={40} className="text-blue-500 mb-6" />
                <p className="text-xs font-bold tracking-widest text-gray-400 mb-2 uppercase">Experience</p>
                <h3 className="text-2xl font-black tracking-tighter uppercase leading-tight mb-4">Freelance Web<br />Developer</h3>
                <p className="font-medium text-sm text-gray-300 mb-6">Designed responsive digital products. Collaborated with stakeholders to translate business requirements into tech solutions.</p>
              </div>
              <div className="pt-4 border-t border-gray-800">
                <p className="text-xs font-bold uppercase text-blue-500">Problem Solving</p>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black pt-16 mt-12 relative overflow-hidden">
        {/* Footer Marquee */}
        <div className="bg-yellow-400 text-black py-4 border-y-4 border-black w-full rotate-2 scale-105 absolute top-10 z-10">
          <div className="animate-marquee">
            {Array(20).fill("OPEN FOR INTERNSHIPS • LET'S BUILD SOMETHING • ").map((text, i) => (
              <span key={i} className="text-xl md:text-2xl font-black tracking-widest px-4 uppercase">{text}</span>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 pb-8 relative z-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-black text-2xl leading-none">G</span>
              </div>
              <span className="text-3xl font-black tracking-tighter text-white uppercase">Ganesh.</span>
            </div>

            <div className="flex gap-8 text-sm font-bold tracking-widest uppercase text-gray-400">
              <a href="#about" className="hover:text-yellow-400">About</a>
              <a href="#projects" className="hover:text-yellow-400">Projects</a>
              <a href="#skills" className="hover:text-yellow-400">Skills</a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-gray-500 font-bold uppercase text-xs tracking-widest gap-4">
            <div className="flex gap-6">
              <a href="https://linkedin.com/in/ganesh017" className="hover:text-white">LinkedIn</a>
              <a href="https://github.com/GaneshC-17" className="hover:text-white">GitHub</a>
              <a href="mailto:ganeshchandankere017@gmail.com" className="hover:text-white">Email</a>
            </div>
            <p>Copyright © {new Date().getFullYear()} GANESH. Design Inspired.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;