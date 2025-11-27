import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code2, Briefcase, User, FileText, ExternalLink, ChevronDown, Menu, X, Download, Lightbulb, Terminal, Rocket } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // EDIT YOUR RESUME PDF URL HERE
  const resumePdfUrl = 'https://drive.google.com/file/d/1AhRqeSIbu7eWPD3OytJDDxmMAE8pIc6O/view?usp=sharing';
  
  const skills = {
    languages: ['Kotlin', 'Java', 'Dart', 'JavaScript', 'C', 'C++', 'Python', 'Sql', 'HTML', 'CSS'],
    frameworks: ['Flutter', 'Tailwindcss', 'Bootstrap', 'ReactJS', 'NodeJs', 'ExpressJs'],
    database: ['MySql', 'PostgreSQL', 'MongoDb', 'Firestore'],
    tools: ['Git, Github', 'JupyterNotebook', 'Android Studio', 'VS Code', 'Firebase', 'PowerBI', 'Tableau'],
    other: ['AI/ML', 'Data Science', 'Data Analytics', 'SDLC', 'Mobile App Development', 'Web Development']
  };

  const projects = [
    {
      id: 1,
      title: 'LexPath - Career & Education Platform for Law Students',
      description: 'Built a comprehensive full-stack career platform for law students to explore career paths, discover colleges, track entrance exams, and apply for legal jobs. Implemented JWT-based authentication with role-based access control and admin dashboard for content management.',
      tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'shadcn/ui', 'JWT', 'Multer', 'Axios'],
      github: 'https://github.com/Ayush-Sakpal',
      live: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'Fluff N Fold - Laundry App',
      description: 'Developed a high-performance laundry app with Google login and real-time order tracking. Successfully scaled the app for 1,500+ bookings weekly, maintaining fast response times for superior user experience.',
      tech: ['Flutter', 'Firebase', 'Firestore', 'Dart', 'Figma'],
      github: 'https://github.com/Ayush-Sakpal',
      live: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
      featured: true
    },
    {
      id: 3,
      title: 'PennyPulse - Expense Tracker',
      description: 'Built a scalable, user-friendly expense tracking app with SMS scraping, budgeting, and analytics features. Engineered an engaging interface that increased user retention through real-time budget insights and financial tracking.',
      tech: ['Kotlin', 'Node.js', 'PostgreSQL', 'Figma'],
      github: 'https://github.com/Ayush-Sakpal',
      live: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      featured: false
    },
    {
      id: 4,
      title: 'Milma App - Food Ordering System',
      description: 'Designed and implemented a comprehensive food ordering app for college canteen, serving 2,000+ users with real-time order tracking, push notifications, and seamless payment integration.',
      tech: ['Flutter', 'Firebase', 'MongoDB', 'Dart', 'Figma'],
      github: 'https://github.com/Ayush-Sakpal',
      live: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
      featured: false
    },
    {
      id: 5,
      title: 'ConvoSphere - Chat Application',
      description: 'Created a responsive real-time chat application with messaging and media sharing capabilities, supporting over 1,000 users. Built with Firebase for real-time data synchronization and scalable cloud infrastructure.',
      tech: ['Flutter', 'Firebase', 'Dart', 'Figma'],
      github: 'https://github.com/Ayush-Sakpal',
      live: 'https://example.com',
      image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80',
      featured: false
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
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
    if (resumePdfUrl.includes('drive.google.com')) {
      const fileId = extractGoogleDriveId(resumePdfUrl);
      link.href = `https://drive.google.com/uc?export=download&id=${fileId}`;
    } else {
      link.href = resumePdfUrl;
    }
    link.download = 'Ayush_Sakpal_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const extractGoogleDriveId = (url) => {
    const patterns = [
      /\/file\/d\/([^\/]+)/,
      /id=([^&]+)/,
      /\/d\/([^\/]+)/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    return url;
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen relative overflow-x-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Cursor Follower Effect */}
      <div 
        className="fixed w-96 h-96 pointer-events-none z-0 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        }}
      ></div>

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 shadow-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/50">
                AS
              </div>
              <span className="hidden sm:block text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Ayush Sakpal
              </span>
            </div>
            
            <div className="hidden lg:flex items-center space-x-1">
              {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative px-6 py-2 capitalize transition-all rounded-lg ${
                    activeSection === section 
                      ? 'text-blue-400' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
                  )}
                </button>
              ))}
              <button
                onClick={() => setShowResume(true)}
                className="flex items-center gap-2 px-6 py-2 ml-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all font-semibold"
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
              {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize py-3 px-4 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all"
                >
                  {section}
                </button>
              ))}
              <button
                onClick={() => { setShowResume(true); setIsMenuOpen(false); }}
                className="flex items-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                <FileText size={18} />
                View Resume
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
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
                    Building Digital
                  </span>
                  <br />
                  <span className="text-white">Experiences</span>
                </h1>
                <p className="text-xl text-slate-400 leading-relaxed">
                  B.Tech Computer Science student at IIIT Kottayam with a passion for building scalable, 
                  user-friendly applications. Aspiring Software Engineer focused on mobile app development, 
                  backend engineering, and AI/ML.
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
                <a href="https://github.com/Ayush-Sakpal" target="_blank" rel="noopener noreferrer" 
                   className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/50 transition-all hover:scale-110">
                  <Github size={24} />
                </a>
                <a href="http://www.linkedin.com/in/aayush-sakpal" target="_blank" rel="noopener noreferrer"
                   className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/50 transition-all hover:scale-110">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:ayushms1027@gmail.com"
                   className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:bg-slate-800 hover:border-blue-500/50 transition-all hover:scale-110">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-3xl animate-pulse"></div>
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
                      <div><span className="text-purple-400">name:</span> <span className="text-green-400">"Ayush Sakpal"</span>,</div>
                      <div><span className="text-purple-400">role:</span> <span className="text-green-400">"Software Engineer"</span>,</div>
                      <div><span className="text-purple-400">education:</span> <span className="text-orange-400">"IIIT Kottayam"</span>,</div>
                      <div><span className="text-purple-400">location:</span> <span className="text-green-400">"Kerala, IN"</span>,</div>
                      <div><span className="text-purple-400">skills:</span> <span className="text-white">['Mobile Dev', 'Web Dev', 'AI/ML']</span></div>
                    </div>
                    <div className="text-white">{'}'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Passionate about creating impactful digital solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 border border-slate-700/50 hover:border-blue-500/30 transition-all">
              <User className="text-blue-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
              <p className="text-slate-300 leading-relaxed">
                I'm a B.Tech Computer Science student at Indian Institute of Information Technology, Kottayam (IIIT-K) 
                with a deep passion for building scalable, user-friendly applications. As an aspiring software engineer 
                and tech enthusiast, I love turning complex problems into elegant, intuitive solutions through creative 
                problem-solving.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 border border-slate-700/50 hover:border-blue-500/30 transition-all">
              <Lightbulb className="text-blue-400 mb-4" size={32} />
              <h3 className="text-2xl font-bold mb-4">What I Do</h3>
              <p className="text-slate-300 leading-relaxed">
                My journey spans exciting projects across mobile app development, backend engineering, and AI/ML. 
                I specialize in building applications that have served thousands of users, from real-time chat apps 
                to comprehensive career platforms. Currently expanding my skills in backend technologies, scalable 
                app development, and exploring AI-based expert systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 bg-slate-900/30 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-16 gap-4">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Skills & <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Expertise</span>
              </h2>
              <p className="text-slate-400 text-lg">Technologies I work with</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div 
                key={category}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105 group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Code2 className="text-blue-400 group-hover:scale-110 transition-transform" size={28} />
                  <h3 className="text-xl font-bold capitalize">{category}</h3>
                </div>
                <div className="space-y-3">
                  {items.map((skill, i) => (
                    <div 
                      key={i}
                      className="px-4 py-2 bg-slate-800/50 rounded-lg hover:bg-blue-500/10 hover:border-blue-500/50 border border-transparent transition-all"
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

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-16 gap-4">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Featured <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Projects</span>
              </h2>
              <p className="text-slate-400 text-lg">Some of my recent work</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div 
                key={project.id}
                className="group bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-[1.02]"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-blue-500 rounded-full text-xs font-semibold">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-lg text-blue-400 text-sm hover:bg-blue-500/20 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all text-sm font-semibold"
                    >
                      <Github size={18} /> View Code
                    </a>
                    <a 
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all text-sm font-semibold"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-slate-900/30 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Let's Work <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'm always excited to discuss new opportunities, 
            innovative ideas, and ways we can work together to build something amazing.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <a 
              href="mailto:ayushms1027@gmail.com"
              className="group p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105"
            >
              <Mail className="text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-slate-400">ayushms1027@gmail.com</p>
            </a>
            
            <a 
              href="https://github.com/Ayush-Sakpal"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105"
            >
              <Github className="text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-sm text-slate-400">@Ayush-Sakpal</p>
            </a>
            
            <a 
              href="http://www.linkedin.com/in/aayush-sakpal"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all hover:scale-105"
            >
              <Linkedin className="text-blue-400 mb-4 mx-auto group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">LinkedIn</h3>
              <p className="text-sm text-slate-400">Connect with me</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            © 2025 Ayush Sakpal. Crafted with React & Tailwind CSS
          </p>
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
                <button
                  onClick={downloadResume}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 rounded-xl hover:bg-green-700 transition-all text-sm font-semibold"
                >
                  <Download size={18} />
                  Download PDF
                </button>
                <button 
                  onClick={() => setShowResume(false)}
                  className="p-2 hover:bg-slate-800 rounded-xl transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-hidden bg-slate-800">
              {resumePdfUrl.includes('drive.google.com') ? (
                <iframe
                  src={`https://drive.google.com/file/d/${extractGoogleDriveId(resumePdfUrl)}/preview`}
                  className="w-full h-full"
                  title="Resume PDF"
                  style={{ minHeight: '500px' }}
                  allow="autoplay"
                />
              ) : (
                <iframe
                  src={`${resumePdfUrl}#toolbar=0&navpanes=0`}
                  className="w-full h-full"
                  title="Resume PDF"
                  style={{ minHeight: '500px' }}
                />
              )}
            </div>

            <div className="p-4 bg-slate-900 border-t border-slate-800 text-center">
              <p className="text-sm text-slate-400">
                💡 Tip: Use the download button above to save the PDF or view in full screen
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;