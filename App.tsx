
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Linkedin, Mail, Phone, MapPin, Code2, Database, Layout, 
  Settings, FlaskConical, Globe, ChevronRight, Download, Send, Menu, X, Sparkles, Cpu, Layers, Workflow, Terminal
} from 'lucide-react';
import Section from './components/Section';
import ExperienceCard from './components/ExperienceCard';
import ProjectCard from './components/ProjectCard';
import ChatBot from './components/ChatBot';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILLS, EDUCATION, CERTIFICATIONS, LANGUAGES } from './constants';

// Moved static data outside the component to avoid recreation and potential scope issues
const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' }
];

const SKILL_ICONS: Record<string, React.ReactNode> = {
  "Programming": <Code2 size={24} />,
  "Backend": <Database size={24} />,
  "Frontend": <Layout size={24} />,
  "DevOps & Tools": <Settings size={24} />,
  "Testing": <FlaskConical size={24} />,
  "Other": <Globe size={24} />
};

const SystemsVisual: React.FC = () => {
  return (
    <div className="relative w-full h-[300px] md:h-[450px] flex items-center justify-center">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
      
      {/* Central Node */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="relative z-10 w-24 h-24 rounded-3xl glass-effect border border-blue-500/30 flex items-center justify-center text-blue-500 shadow-2xl shadow-blue-500/20"
      >
        <Cpu size={40} className="animate-pulse" />
        
        {/* Orbital Rings */}
        <div className="absolute inset-[-20px] border border-white/5 rounded-full"></div>
        <div className="absolute inset-[-60px] border border-white/5 rounded-full"></div>
      </motion.div>

      {/* Floating System Nodes */}
      {[
        { icon: <Database size={20} />, label: "Data", x: -140, y: -80, delay: 0 },
        { icon: <Globe size={20} />, label: "API", x: 140, y: -60, delay: 0.5 },
        { icon: <Layers size={20} />, label: "Architecture", x: -100, y: 120, delay: 1 },
        { icon: <Workflow size={20} />, label: "Pipeline", x: 120, y: 100, delay: 1.5 },
        { icon: <Terminal size={20} />, label: "DevOps", x: 0, y: -160, delay: 2 }
      ].map((node, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: node.x,
            y: node.y,
            translateY: [0, 10, 0] 
          }}
          transition={{ 
            delay: node.delay,
            duration: 0.8,
            translateY: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute z-20 flex flex-col items-center gap-2"
        >
          <div className="w-12 h-12 rounded-xl glass-effect border border-white/10 flex items-center justify-center text-blue-400/80 shadow-xl">
            {node.icon}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 whitespace-nowrap bg-[#030712]/80 px-2 py-0.5 rounded">
            {node.label}
          </span>
          
          {/* Connection Line to center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[200px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent origin-center" 
               style={{ rotate: `${Math.atan2(-node.y, -node.x) * (180/Math.PI)}deg`, width: `${Math.sqrt(node.x*node.x + node.y*node.y)}px` }}>
          </div>
        </motion.div>
      ))}

      {/* Data Stream Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: "100%", opacity: 0 }}
            animate={{ 
              x: "-100%", 
              opacity: [0, 1, 0],
              y: Math.random() * 400 - 200 
            }}
            transition={{ 
              duration: 3 + Math.random() * 5, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "linear"
            }}
            className="absolute w-20 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
          />
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'education'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top >= -200 && rect.top <= 400;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#030712]">
      {/* AI Assistant Floating Button & Modal */}
      <ChatBot />

      {/* Dynamic Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'py-4 glass-effect mx-4 mt-4 rounded-2xl shadow-2xl shadow-black/50' : 'py-8 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <motion.a 
            href="#hero" 
            className="text-xl font-black text-white tracking-tighter"
            whileHover={{ scale: 1.05 }}
          >
            TONY<span className="text-blue-500">.</span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map(item => (
              <a 
                key={item.id} 
                href={`#${item.id}`}
                className={`text-[13px] font-bold uppercase tracking-widest transition-all duration-300 hover:text-white ${
                  activeSection === item.id ? 'text-blue-500' : 'text-slate-500'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a 
              href={PERSONAL_INFO.gmailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-bold uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20 flex items-center gap-2"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-[#030712]/95 backdrop-blur-xl border-b border-slate-800"
            >
              <div className="flex flex-col gap-6 p-8">
                {NAV_ITEMS.map(item => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-bold uppercase tracking-widest ${
                      activeSection === item.id ? 'text-blue-500' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a 
                  href={PERSONAL_INFO.gmailLink}
                  className="w-full text-center py-4 rounded-xl bg-blue-600 text-white font-bold uppercase tracking-widest"
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header id="hero" className="relative min-h-[90svh] flex items-center pt-24 lg:pt-16 overflow-hidden hero-glow section-dot">
        <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-center">
            
            {/* Column 1: Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] lg:leading-[0.95] tracking-tight text-gradient">
                Building <br /> Modern <span className="text-blue-600 italic">Systems.</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-slate-400 mb-10 leading-relaxed max-w-2xl font-medium">
                I'm <span className="text-white font-bold">Tony Ayda</span>, a Software Developer specializing in high-performance backends and clean architectural design.
              </p>
              
              <div className="flex flex-wrap gap-4 items-center">
                <a href="#projects" className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-2xl shadow-blue-600/20 flex items-center gap-2">
                  View Projects <ChevronRight size={18} />
                </a>
                <a 
                  href={PERSONAL_INFO.cvUrl} 
                  download 
                  className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Download size={18} /> Resume
                </a>
                <br></br>
                <div className="flex gap-4 sm:ml-4 mt-4 sm:mt-0">
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="p-3.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 transition-all">
                    <Github size={20} />
                  </a>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="p-3.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 transition-all">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Column 2: Systems Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              <SystemsVisual />
            </motion.div>

          </div>
        </div>
        
        {/* Decorative Scroll Hint */}
        <div className="absolute bottom-12 left-8 hidden lg:flex items-center gap-4 text-slate-600">
           <div className="w-px h-16 bg-gradient-to-b from-blue-500 to-transparent"></div>
           <span className="text-[10px] uppercase tracking-[0.4em] font-bold vertical-text">Scroll</span>
        </div>
      </header>

      {/* About Section */}
      <Section id="about" title="Crafting Systems">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-8">
            <p className="text-2xl md:text-3xl text-slate-200 leading-snug font-medium">
              {PERSONAL_INFO.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-slate-800/50">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">Based in</span>
                <span className="text-white font-semibold text-lg">{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500">Contact</span>
                <span className="text-white font-semibold text-lg">{PERSONAL_INFO.email}</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { label: 'Users Supported', val: '200+' },
              { label: 'Deployment Speed', val: '+40%' },
              { label: 'Test Coverage', val: '80%' },
              { label: 'Efficiency Gain', val: '20h' }
            ].map((stat, i) => (
              <div key={i} className="p-8 bg-[#0f172a]/40 border border-slate-800/60 rounded-[2rem] hover:border-blue-500/30 transition-all group">
                <div className="text-3xl font-black text-white mb-2 group-hover:text-blue-500 transition-colors">{stat.val}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience Section */}
      <div className="bg-slate-900/10">
        <Section id="experience" title="The Journey">
          <div className="max-w-4xl mx-auto">
            {EXPERIENCES.map((exp, idx) => (
              <ExperienceCard key={idx} exp={exp} />
            ))}
          </div>
        </Section>
      </div>

      {/* Projects Section */}
      <Section id="projects" title="Selected Work">
        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>
      </Section>

      {/* Skills Section */}
      <div className="bg-slate-900/10 section-dot">
        <Section id="skills" title="Expertise">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((category) => (
              <div key={category.name} className="p-10 bg-[#0f172a]/30 border border-slate-800/60 rounded-[2.5rem] hover:bg-[#111a2e] hover:border-slate-700 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/5 flex items-center justify-center text-blue-500 mb-8 border border-blue-500/10 group-hover:scale-110 transition-transform">
                  {SKILL_ICONS[category.name] || <Code2 size={28} />}
                </div>
                <h3 className="text-xl font-bold text-white mb-6">{category.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-slate-900/80 rounded-xl text-slate-400 text-[13px] border border-slate-800/40">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Education & Credentials */}
      <Section id="education" title="Foundations">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <div className="flex items-center gap-4 mb-10">
              <span className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">1</span>
              <h3 className="text-2xl font-bold text-white tracking-tight">Education</h3>
            </div>
            <div className="space-y-10">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className="absolute left-0 top-1 bottom-1 w-px bg-slate-800"></div>
                  <div className="mb-2">
                    <span className="text-blue-500 font-bold uppercase tracking-widest text-[10px]">{edu.period}</span>
                    <h4 className="text-xl font-bold text-white mt-1">{edu.degree}</h4>
                    <p className="text-slate-400 font-medium">{edu.institution}</p>
                  </div>
                  <div className="space-y-1">
                    {edu.details.map((detail, dIdx) => (
                      <p key={dIdx} className="text-sm text-slate-500 font-medium">• {detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-16">
            <div>
              <div className="flex items-center gap-4 mb-10">
                <span className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold">2</span>
                <h3 className="text-2xl font-bold text-white tracking-tight">Certifications</h3>
              </div>
              <div className="grid gap-3">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="flex justify-between items-center p-6 bg-slate-900/40 border border-slate-800/60 rounded-2xl group hover:border-blue-500/20 transition-all">
                    <span className="text-slate-300 font-bold group-hover:text-white transition-colors">{cert.name}</span>
                    <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">{cert.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-10">
                <span className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold">3</span>
                <h3 className="text-2xl font-bold text-white tracking-tight">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-4">
                {LANGUAGES.map((lang, idx) => (
                  <div key={idx} className="px-6 py-4 bg-slate-900/40 border border-slate-800/60 rounded-2xl">
                    <div className="text-white font-bold mb-1">{lang.name}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{lang.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="pt-32 pb-16 bg-[#030712] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-white mb-12 leading-tight tracking-tighter">
              Let's craft the <br /> <span className="text-blue-500">future.</span>
            </h2>
            
            <div className="flex flex-wrap justify-center gap-6 mb-24">
              <a 
                href={PERSONAL_INFO.gmailLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-6 rounded-3xl bg-blue-600 text-white font-black uppercase tracking-widest text-sm hover:bg-blue-500 transition-all shadow-2xl shadow-blue-600/30 flex items-center gap-3"
              >
                Send an Email <Send size={20} />
              </a>
              <a 
                href={PERSONAL_INFO.cvUrl} 
                download
                className="px-12 py-6 rounded-3xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all flex items-center gap-3"
              >
                Download Resume <Download size={20} />
              </a>
            </div>
          </motion.div>

          {/* Social and Navigation Footer Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 pt-16 border-t border-slate-900/50">
            <div className="text-left">
              <div className="text-white font-black text-2xl tracking-tighter mb-2">TONY.</div>
              <p className="text-slate-600 text-sm max-w-xs leading-relaxed font-medium">Software Developer focused on performance and modern architectural principles.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex gap-0">
                {/*NAV_ITEMS.map(item => (
                  <a key={item.id} href={`#${item.id}`} className="text-[11px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">{item.label}</a>
                ))*/}
              </div>
              <div className="flex gap-4">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 rounded-xl text-slate-500 hover:text-white transition-all">
                  <Github size={18} />
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 rounded-xl text-slate-500 hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-20 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-700">
            © {new Date().getFullYear()} Tony Ayda — Amioun, Lebanon
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
