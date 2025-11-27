import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Briefcase,
  User,
  FileText,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Download,
  Lightbulb,
  Terminal,
  Rocket
} from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Local resume file (uploaded). Use sandbox link for downloads if your deployment supports it.
  // If you're deploying to Netlify/Vercel/GitHub Pages, upload resume.pdf to public/ and replace with '/resume.pdf'
  const resumePdfUrl = 'https://drive.google.com/file/d/1MTu740RoGnWismAgv2a7sTl3hRPEgrL0/preview';


  const skills = {
    languages: ['JavaScript', 'Java', 'Python', 'C', 'C++'],
    backend: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'JWT'],
    frontend: ['React.js', 'Tailwind CSS','TypeScript','Next.js'],
    database: ['MongoDB', 'MySQL'],
    tools: ['Git', 'Docker', 'Postman', 'bcrypt'],
    other: ['Cloud Basics', 'Cybersecurity Fundamentals']
  };

  
   const projects = [
  {
    id: 1,
    title: 'School Website – Modern Educational Portal',
    description:
      'Designed and developed a modern, responsive school website featuring structured informational pages, student-centric UI, and fully optimized layouts for mobile and web. Built with clean architecture ensuring fast load times and smooth navigation.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/ssj317',
    live: 'https://startling-cascaron-a840d3.netlify.app/',
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=1200&q=80',
    featured: true
  },
  {
    id: 2,
    title: 'Jewellery E-Commerce Website',
    description:
      'Developed a fully responsive jewellery e-commerce platform with elegant UI, product galleries, category filtering, smooth animations, and modern design. Focused on premium user experience with seamless browsing across devices.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript','MongoDB','Node.js','Express.js'],
    github: 'https://github.com/ssj317',
    live: 'https://nymara.netlify.app/',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80',
    featured: false
  },
  {
    id: 3,
    title: 'Bharat Onesty – Tea E-Commerce Platform',
    description:
      'A production-ready e-commerce web application for premium tea products, featuring product listings, responsive UI, clean branding and optimized performance for real commerce use cases.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript','Node.js','Express.js','MongoDB','Payment Gateway Integration'],
    github: 'https://github.com/ssj317',
    live: 'https://bharatonesty.com/',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    featured: false
  },
 {
  id: 4,
  title: 'RESQ – Emergency Response System',
  description:
    'Developed a full-stack emergency incident-reporting system with real-time submissions, geolocation validation, and dashboards designed to reduce responder triage time.',
  tech: ['React.js', 'Node.js', 'MongoDB', 'Geolocation API', 'Tailwind CSS'],
  github: 'https://github.com/ssj317',
  live: 'https://resqq-frontend.onrender.com/',
  image: 'https://images.unsplash.com/photo-1527482937786-6608f6e14c15?w=1200&q=80',
  featured: false
}


];

  

  const experience = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Elite8Digital',
      period: 'Sep 2025 – Present',
      bullets: [
        'Optimized REST APIs using Node.js & Express — reduced response latency by ~35% via query restructuring and schema improvements.',
        'Improved MongoDB performance by restructuring aggregation pipelines & adding compound indexes, improving query speed by ~40%.',
        'Refactored legacy backend modules to improve reliability and reduce repeated production errors by ~18%.',
        'Collaborated with frontend teams to streamline API contracts and reduce integration issues by ~25%.'
      ]
    }
  ];

  const certifications = [
    'MySQL Database Certification — HackerRank',
    'Introduction to Cybersecurity — Cisco Networking Academy'
  ];

  const achievements = [
    'Selected for internal round of Smart India Hackathon (SIH) at IIIT Kottayam.',
    'Cleared the first round of Google Developer Student Clubs (GDSC).'
  ];

  // Contact details (from resume)
  const contact = {
    name: 'Sai Subham Jena',
    location: 'Bhubaneswar, Odisha, India',
    phone: '+91-9861568056',
    email: 'jenasaisubham@gmail.com',
    linkedin: 'https://linkedin.com/in/saisubham-jena-a3aa6326b',
    github: 'https://github.com/ssj317'
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

 const downloadResume = () => {
  const link = document.createElement('a');
  link.href = 'https://drive.google.com/uc?export=download&id=1MTu740RoGnWismAgv2a7sTl3hRPEgrL0';
  link.download = `${contact.name.replace(/\s+/g, '_')}_Resume.pdf`;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


  return (
    <div className="bg-slate-950 text-white min-h-screen relative overflow-x-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(59, 130, 246, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.06) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Cursor Follower */}
      <div
        className="fixed w-96 h-96 pointer-events-none z-0 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)'
        }}
      />

      {/* Navigation */}
      <nav
        className={`fixed w-full z-40 transition-all duration-500 ${
          scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 shadow-xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/30">
                SJ
              </div>
              <span className="hidden sm:block text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                {contact.name}
              </span>
            </div>

            <div className="hidden lg:flex items-center space-x-1">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative px-4 py-2 capitalize transition-all rounded-lg ${
                    activeSection === section ? 'text-blue-400' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
                  )}
                </button>
              ))}
              <button
                onClick={() => setShowResume(true)}
                className="flex items-center gap-2 px-4 py-2 ml-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all font-semibold"
              >
                <FileText size={18} />
                Resume
              </button>
            </div>

            <button className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800">
            <div className="px-4 py-6 space-y-3">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize py-3 px-4 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all"
                >
                  {section}
                </button>
              ))}
              <button
                onClick={() => {
                  setShowResume(true);
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                <FileText size={18} />
                View Resume
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 relative pt-20">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium">
                <Rocket size={16} />
                Available for opportunities
              </div>

              <div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Building Reliable
                  </span>
                  <br />
                  <span className="text-white">Full-Stack Systems</span>
                </h1>
                <p className="text-xl text-slate-400 leading-relaxed">
                  Full Stack Developer Intern at Elite8Digital and B.Tech CSE student at IIIT Kottayam.
                  I build scalable backend systems, real-time apps, and full-stack platforms using Node.js, Express, MongoDB, React and WebSockets.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-105"
                >
                  View Projects
                  <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="flex items-center gap-2 px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-xl font-semibold hover:bg-slate-800 transition-all hover:scale-105"
                >
                  <Mail size={20} />
                  Get In Touch
                </button>
              </div>

              <div className="flex gap-6 pt-4">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/50 transition-all hover:scale-110"
                >
                  <Github size={24} />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/50 transition-all hover:scale-110"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/50 transition-all hover:scale-110"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-3xl animate-pulse" />
                <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl">
                  <Terminal className="text-blue-400 mb-4" size={32} />
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400">const</span>
                      <span className="text-white">developer</span>
                      <span className="text-slate-400">=</span>
                      <span className="text-white">{'{'}</span>
                    </div>
                    <div className="pl-4 space-y-2">
                      <div>
                        <span className="text-purple-400">name:</span>{' '}
                        <span className="text-green-400">"Sai Subham Jena"</span>,
                      </div>
                      <div>
                        <span className="text-purple-400">role:</span>{' '}
                        <span className="text-green-400">"Full Stack Developer"</span>,
                      </div>
                      <div>
                        <span className="text-purple-400">education:</span>{' '}
                        <span className="text-orange-400">"IIIT Kottayam"</span>,
                      </div>
                      <div>
                        <span className="text-purple-400">location:</span>{' '}
                        <span className="text-green-400">"Bhubaneswar, IN"</span>,
                      </div>
                      <div>
                        <span className="text-purple-400">skills:</span>{' '}
                        <span className="text-white">['Backend', 'Realtime', 'Full-Stack']</span>
                      </div>
                    </div>
                    <div className="text-white">{'}'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Passionate about creating impactful digital solutions and building reliable systems used by real users.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 border border-slate-700/50 hover:border-blue-500/30 transition-all">
              <User className="text-blue-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
              <p className="text-slate-300 leading-relaxed">
                I'm a B.Tech Computer Science student at IIIT Kottayam and currently a Full Stack Developer Intern at Elite8Digital.
                I focus on backend engineering, API optimization, database performance tuning and building end-to-end full-stack applications.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 border border-slate-700/50 hover:border-blue-500/30 transition-all">
              <Lightbulb className="text-blue-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">What I Do</h3>
              <p className="text-slate-300 leading-relaxed">
                I build scalable, production-ready systems: REST APIs, realtime apps (WebSockets), and full-stack web platforms.
                I enjoy optimizing performance, improving database queries, and collaborating with product and frontend teams to ship robust solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-4 bg-slate-900/30 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-2">
                Skills & <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Expertise</span>
              </h2>
              <p className="text-slate-400 text-lg">Technologies I work with</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div
                key={category}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105 group"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Code2 className="text-blue-400 group-hover:scale-110 transition-transform" size={22} />
                  <h3 className="text-lg font-bold capitalize">{category}</h3>
                </div>
                <div className="space-y-2">
                  {items.map((skill, i) => (
                    <div
                      key={i}
                      className="px-3 py-2 bg-slate-800/50 rounded-md hover:bg-blue-500/10 hover:border-blue-500/50 border border-transparent transition-all"
                    >
                      <span className="text-slate-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-2">
                Featured <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Projects</span>
              </h2>
              <p className="text-slate-400">Some of my recent work</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-[1.02]"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  {project.featured && <div className="absolute top-4 right-4 px-3 py-1 bg-blue-500 rounded-full text-xs font-semibold">Featured</div>}
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-lg text-blue-400 text-sm hover:bg-blue-500/20 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all text-sm font-semibold">
                      <Github size={18} /> View Code
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all text-sm font-semibold">
                        <ExternalLink size={16} /> Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Experience
            </h2>
            <p className="text-slate-400">What I’ve worked on</p>
          </div>

          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <div key={idx} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 border border-slate-700/50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-slate-400">{exp.company} • {exp.period}</p>
                  </div>
                </div>

                <ul className="mt-4 text-slate-300 list-disc list-inside space-y-2">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Achievements */}
      <section className="py-16 px-4 bg-slate-900/20 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 border border-slate-700/50">
            <h3 className="text-2xl font-bold mb-4">Certifications</h3>
            <ul className="text-slate-300 space-y-2">
              {certifications.map((c, i) => (
                <li key={i}>• {c}</li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 border border-slate-700/50">
            <h3 className="text-2xl font-bold mb-4">Achievements</h3>
            <ul className="text-slate-300 space-y-2">
              {achievements.map((a, i) => (
                <li key={i}>• {a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-4 bg-slate-900/30 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Let's Work <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Have a project or want to collaborate? I’m always excited to discuss opportunities to build impactful software.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <a
              href={`mailto:${contact.email}`}
              className="group p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105"
            >
              <Mail className="text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-slate-400">{contact.email}</p>
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105"
            >
              <Github className="text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-sm text-slate-400">@ssj317</p>
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105"
            >
              <Linkedin className="text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">LinkedIn</h3>
              <p className="text-sm text-slate-400">Connect with me</p>
            </a>
          </div>

          <div className="flex justify-center gap-4">
            <a href="https://bharatonesty.com/" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white underline">
              BharatOnesty
            </a>
            <a href="https://nymara.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white underline">
              Jewellery
            </a>
            <a href="https://startling-cascaron-a840d3.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white underline">
             School-Website
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">© {new Date().getFullYear()} {contact.name}</p>
        </div>
      </footer>

      {/* Resume Modal */}
      {showResume && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-blue-500/30 shadow-2xl flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 border-b border-slate-800 bg-slate-900">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <FileText size={28} className="text-blue-400" />
                Resume
              </h3>
              <div className="flex flex-wrap gap-3">
                <button onClick={downloadResume} className="flex items-center gap-2 px-4 py-2 bg-green-600 rounded-xl hover:bg-green-700 transition-all text-sm font-semibold">
                  <Download size={18} />
                  Download PDF
                </button>
                <button onClick={() => setShowResume(false)} className="p-2 hover:bg-slate-800 rounded-xl transition-colors">
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden bg-slate-800">
              {/* If hosting /resume.pdf in public, change src to '/resume.pdf' */}
              <iframe
  src={resumePdfUrl}
  className="w-full h-full"
  title="Resume PDF"
  style={{ minHeight: '500px' }}
/>

            </div>

            <div className="p-4 bg-slate-900 border-t border-slate-800 text-center">
              <p className="text-sm text-slate-400">💡 Tip: Use the download button above to save the PDF or view in full screen</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
