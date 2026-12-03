import { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, Menu, X, Code2, Rocket, Award, Heart, Database, Cpu, Download, LucideIcon } from 'lucide-react';
import MyProjects from './MyProjects';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'community'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const NavLink = ({ id, label, icon: Icon }: { id: string; label: string; icon: LucideIcon }) => (
    <button
      onClick={() => scrollToSection(id)}
      className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-300 ${
        activeSection === id
          ? 'bg-white/20 text-white font-semibold'
          : 'text-gray-700 hover:bg-white/10 hover:text-gray-900'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans">
      {/* Mobile Menu Button */}
                <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className={`lg:hidden fixed top-6 left-6 z-50 p-3 rounded-xl shadow-xl transition-all duration-300 ${
          scrolled ? 'bg-white' : 'bg-[#D4B5A0]'
        }`}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

      {/* Enhanced Sidebar */}
      <aside className={`fixed left-0 top-0 h-screen w-80 bg-gradient-to-b from-[#D4B5A0] to-[#C9A589] overflow-y-auto transition-transform duration-300 z-40 shadow-2xl ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-8">
          {/* Profile Photo with Glow */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-white/30 rounded-full blur-xl"></div>
              <div className="relative w-44 h-44 rounded-full overflow-hidden bg-white shadow-2xl ring-4 ring-white/50">
                <img
                  src="assets/Profilepicture1.jpg"
                  alt="Ndaedzo Austin Mukhuba"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Ndaedzo Austin Mukhuba</h2>
            <p className="text-sm text-gray-700 font-medium">AI Engineer & Backend Software Engineer</p>
          </div>

          {/* Navigation */}
          <nav className="mb-8 space-y-2">
            <NavLink id="home" label="Home" icon={Rocket} />
            <NavLink id="about" label="About" icon={Heart} />
            <NavLink id="experience" label="Experience" icon={Code2} />
            <NavLink id="skills" label="Skills" icon={Code2} />
            <NavLink id="projects" label="Projects" icon={Rocket} />
            <NavLink id="education" label="Education" icon={Award} />
            <NavLink id="community" label="Leadership" icon={Heart} />
          </nav>

          <a href="/assets/NdaedzoAustinMukhuba_CV.pdf" download="NdaedzoAustinMukhuba_CV.pdf" className="flex items-center justify-center gap-2 w-full px-4 py-3 mb-6 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors">
            <Download size={18} /> Download CV
          </a>

          {/* Contact Info - Compact */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5 mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">Contact</h3>
            <div className="space-y-3 text-sm">
              <a href="mailto:ndaemukhuba@gmail.com" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
                <Mail size={16} className="flex-shrink-0" />
                <span className="truncate">ndaemukhuba@gmail.com</span>
              </a>
              <a href="tel:+27648134267" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
                <Phone size={16} />
                <span>+27 64 813 4267</span>
              </a>
              <a href="https://linkedin.com/in/ndaedzo-mukhuba-71759033b" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/ndaedxo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
                <Github size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Quick Info</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div>
                <p className="font-semibold text-gray-900">Education</p>
                <p>Bachelor of Computer and Information Sciences in Application Development</p>
                <p className="text-xs">IIE Varsity College</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Location</p>
                <p>Midrand, South Africa</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Languages</p>
                <p>English, Venda</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-80 min-h-screen">
        {/* Hero Section - More Dynamic */}
        <section id="home" className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-8 py-24 md:px-16 lg:px-24 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTAgMGg2MHY2MEgweiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
          <div className="relative z-10">
            <div className="inline-block mb-4 px-4 py-2 bg-[#D4B5A0]/20 backdrop-blur-sm rounded-full">
              <p className="text-[#D4B5A0] text-sm font-semibold">Welcome to my portfolio</p>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              NDAEDZO AUSTIN MUKHUBA
            </h1>
               <p className="text-2xl md:text-3xl text-gray-300 mb-8">
              AI Engineer & Backend Software Engineer
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-[#D4B5A0] text-gray-900 font-semibold rounded-lg hover:bg-[#C9A589] transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    View Projects
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="px-8 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                About Me
              </button>
              <a href="/assets/NdaedzoAustinMukhuba_CV.pdf" download="NdaedzoAustinMukhuba_CV.pdf" className="inline-flex items-center gap-2 px-8 py-3 border border-[#D4B5A0] text-[#D4B5A0] font-semibold rounded-lg hover:bg-[#D4B5A0]/10 transition-all duration-300">
                <Download size={18} /> Download CV
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="px-8 py-20 md:px-16 lg:px-24 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 px-4 py-1 bg-[#D4B5A0]/10 rounded-full">
              <p className="text-[#C9A589] text-sm font-semibold uppercase tracking-wide">About Me</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Building Digital Solutions</h2>
            <p className="text-xl leading-relaxed text-gray-600 mb-8">
              I’m an AI/ML and backend software engineer with a Bachelor of Computer and Information Sciences in Application Development (Magna Cum Laude, 88.6%). I build Python machine-learning pipelines, generative AI and computer-vision prototypes, microservices and REST APIs. My experience includes Kubernetes, DevOps, CI/CD, Azure deployments, SQL and Docker. I focus on reliable data, careful evaluation and delivering useful systems from model to application.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
                <div className="text-4xl font-bold text-[#C9A589] mb-2">3</div>
                <div className="text-gray-600 font-medium">Industry Roles</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
                <div className="text-4xl font-bold text-[#C9A589] mb-2">3</div>
                <div className="text-gray-600 font-medium">Featured ML Projects</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
                <div className="text-4xl font-bold text-[#C9A589] mb-2">24/24</div>
                <div className="text-gray-600 font-medium">Modules with Distinction</div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="px-8 py-20 md:px-16 lg:px-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 px-4 py-1 bg-[#D4B5A0]/10 rounded-full">
              <p className="text-[#C9A589] text-sm font-semibold uppercase tracking-wide">Experience</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">Work History</h2>

            <div className="space-y-8">
              <div className="relative pl-8 pb-8 border-l-2 border-[#D4B5A0]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#C9A589] rounded-full ring-4 ring-white"></div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                    <h3 className="text-2xl font-bold text-gray-900">AI/ML Engineer Graduate Trainee</h3>
                    <span className="px-4 py-1 bg-[#D4B5A0]/20 text-[#8B6F47] text-sm font-semibold rounded-full">February 2026 - Present</span>
                  </div>
                  <p className="text-lg text-[#C9A589] font-semibold mb-4">BETSoftware</p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Engineer and evaluate predictive systems, computer-vision prototypes and compliance platforms. Built an automated horse-racing pipeline and feature store for runner-level win and top-three probabilities; developed a face-embedding retrieval proof of concept for human-reviewed fraud investigations; and co-engineered an internal Gifting, Hospitality and Entertainment compliance dashboard. Also refactored a legacy chatbot frontend into a reusable React component library.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Python</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Machine Learning</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Computer Vision</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">React · TypeScript</span>
                  </div>
                </div>
              </div>

              <div className="relative pl-8 pb-8 border-l-2 border-[#D4B5A0]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#C9A589] rounded-full ring-4 ring-white"></div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                    <h3 className="text-2xl font-bold text-gray-900">Full-Stack Developer</h3>
                    <span className="px-4 py-1 bg-[#D4B5A0]/20 text-[#8B6F47] text-sm font-semibold rounded-full">March 2025 – November 2025</span>
                  </div>
                  <p className="text-lg text-[#C9A589] font-semibold mb-4">IIE Varsity College</p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Built and maintained enterprise applications for staff and student administration using C#, ASP.NET Core/MVC, Entity Framework and PostgreSQL/MySQL. Designed relational schemas and REST APIs, and developed responsive interfaces.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Supported Azure deployments, CI/CD, automated unit tests, bug fixes and peer code reviews to help maintain reliable production services.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">C#</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">ASP.NET MVC/Core</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Web API</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Azure · CI/CD</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">SQL</span>
                  </div>
                </div>
              </div>

              <div className="relative pl-8 pb-8 border-l-2 border-[#D4B5A0]">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#C9A589] rounded-full ring-4 ring-white"></div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                    <h3 className="text-2xl font-bold text-gray-900">Intern Full-Stack Developer</h3>
                    <span className="px-4 py-1 bg-[#D4B5A0]/20 text-[#8B6F47] text-sm font-semibold rounded-full">January 2025 – March 2025</span>
                  </div>
                  <p className="text-lg text-[#C9A589] font-semibold mb-4">ISA Holdings</p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Developed and deployed a Laravel and Vue.js time-series client analytics dashboard. Structured and tuned PostgreSQL and MySQL tables and queries used for scheduled analytics and client reports.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Configured, deployed and troubleshot backend services on Linux to support stable API performance.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">PHP</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Laravel</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">PostgreSQL</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Linux</span>
                  </div>
                </div>
              </div>

              <div className="relative pl-8">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-[#D4B5A0] rounded-full ring-4 ring-white"></div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                    <h3 className="text-2xl font-bold text-gray-900">VC Cares Vice Chairperson</h3>
                    <span className="px-4 py-1 bg-gray-100 text-gray-600 text-sm font-semibold rounded-full">January 2023 – November 2025</span>
                  </div>
                  <p className="text-lg text-[#C9A589] font-semibold mb-4">IIE Varsity College</p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Led and organized more than 20 community outreach initiatives and fundraising events. Spearheaded the Khumo Primary School library development project, coordinating planning, budgeting, volunteers and delivery milestones.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    Coordinated a 355-book donation drive and interactive literacy sessions at Noordwyk Primary School.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Leadership</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Event Management</span>
                    <span className="px-3 py-1 bg-[#D4B5A0]/10 text-[#8B6F47] rounded-full text-sm font-medium">Community Outreach</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="px-8 py-20 md:px-16 lg:px-24 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 px-4 py-1 bg-[#D4B5A0]/10 rounded-full">
              <p className="text-[#C9A589] text-sm font-semibold uppercase tracking-wide">Skills</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">Technical Expertise</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-[#D4B5A0] transition-all duration-300">
                <Code2 className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold mb-4 text-gray-900">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'C#', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'PHP', 'Kotlin', 'HTML/CSS'].map(skill => (
                    <span key={skill} className="px-4 py-2 bg-[#D4B5A0]/10 text-gray-700 rounded-lg text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-[#D4B5A0] transition-all duration-300">
                <Code2 className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold mb-4 text-gray-900">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Vue.js'].map(skill => (
                    <span key={skill} className="px-4 py-2 bg-[#D4B5A0]/10 text-gray-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-[#D4B5A0] transition-all duration-300">
                <Rocket className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold mb-4 text-gray-900">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {['Microservices', 'ASP.NET Core/MVC', 'REST APIs', 'Node.js', 'Laravel', 'Entity Framework'].map(skill => (
                    <span key={skill} className="px-4 py-2 bg-[#D4B5A0]/10 text-gray-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-[#D4B5A0] transition-all duration-300">
                <Cpu className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold mb-4 text-gray-900">AI/ML & Data Science</h3>
                <div className="flex flex-wrap gap-2">
                  {['Generative AI', 'PyTorch', 'scikit-learn', 'LightGBM', 'DINOv2 / Vision Transformers', 'Embeddings', 'Feature Engineering', 'Model Evaluation', 'LLM Fundamentals', 'Data Science'].map(skill => (
                    <span key={skill} className="px-4 py-2 bg-[#D4B5A0]/10 text-gray-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-[#D4B5A0] transition-all duration-300">
                <Database className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold mb-4 text-gray-900">Databases</h3>
                <div className="flex flex-wrap gap-2">
                  {['PostgreSQL', 'MySQL', 'MongoDB', 'Oracle', 'Redis'].map(skill => (
                    <span key={skill} className="px-4 py-2 bg-[#D4B5A0]/10 text-gray-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border border-gray-200 hover:border-[#D4B5A0] transition-all duration-300">
                <Heart className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold mb-4 text-gray-900">DevOps & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {['Kubernetes', 'DevOps', 'Git / GitHub', 'Docker', 'Azure', 'AWS', 'Google Cloud', 'Linux', 'CI/CD', 'Unit Testing', 'Agile/Scrum', 'System Design'].map(skill => (
                    <span key={skill} className="px-4 py-2 bg-[#D4B5A0]/10 text-gray-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <MyProjects />

        {/* Education */}
        <section id="education" className="px-8 py-20 md:px-16 lg:px-24 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 px-4 py-1 bg-[#D4B5A0]/10 rounded-full">
              <p className="text-[#C9A589] text-sm font-semibold uppercase tracking-wide">Education</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">Academic Background</h2>

            <div className="space-y-6">
              <div className="flex items-start gap-6 p-6 bg-gradient-to-r from-[#D4B5A0]/5 to-transparent rounded-xl border-l-4 border-[#C9A589] hover:shadow-lg transition-all duration-300">
                <Award className="text-[#C9A589] flex-shrink-0" size={28} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">BACHELOR OF COMPUTER AND INFORMATION SCIENCES IN APPLICATION DEVELOPMENT</h3>
                  <p className="text-gray-600">IIE Varsity College</p>
                  <p className="text-sm text-gray-500 mt-1">Emeris (IIE Varsity College) · Requirements completed 31 December 2025 · Conferred May 2026</p>
                  <p className="text-sm text-gray-500 mt-1">Computer Science, Software Engineering, Information Systems and Research for ICT · 360 credits · NQF Level 7</p>
                  <p className="text-sm font-semibold text-[#C9A589] mt-2">Magna Cum Laude · 88.6% average · Distinction in 24 of 24 modules</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements and Community */}
        <section id="community" className="px-8 py-20 md:px-16 lg:px-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 px-4 py-1 bg-[#D4B5A0]/10 rounded-full">
              <p className="text-[#C9A589] text-sm font-semibold uppercase tracking-wide">Achievements & Community</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">Beyond the Code</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <article className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <Award className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Academic Distinction</h3>
                <p className="text-gray-600 leading-relaxed">Graduated Magna Cum Laude with distinctions in all 24 curriculum modules and an 88.6% cumulative average. Earned 100% in Information Systems 3E, 96% in Programming 2B and 93% in Introduction to Research for ICT.</p>
              </article>
              <article className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <Heart className="text-[#C9A589] mb-4" size={32} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Vice Chairperson, VC Cares</h3>
                <p className="text-gray-600 leading-relaxed mb-3">Led more than 20 outreach and fundraising initiatives and coordinated volunteers, budgets and delivery for community projects, including the Khumo Primary School library.</p>
                <p className="text-gray-600 leading-relaxed">Coordinated a 355-book donation drive and literacy sessions at Noordwyk Primary School.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-8 py-12 md:px-16 lg:px-24 bg-gray-900 text-gray-300">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Let's Connect</h3>
            <p className="mb-6">Interested in collaboration or have a project in mind?</p>
            <div className="flex justify-center gap-6 mb-8">
              <a href="mailto:ndaemukhuba@gmail.com" className="hover:text-[#D4B5A0] transition-colors">
                <Mail size={24} />
              </a>
              <a href="https://linkedin.com/in/ndaedzo-mukhuba-71759033b" className="hover:text-[#D4B5A0] transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com/ndaedxo" className="hover:text-[#D4B5A0] transition-colors">
                <Github size={24} />
              </a>
            </div>
            <div className="border-t border-gray-800 pt-8">
              <p className="text-sm">© 2026 Ndaedzo Austin Mukhuba. All rights reserved.</p>
              <p className="text-sm mt-2 text-gray-500">Built with React & Tailwind CSS</p>
            </div>
          </div>
        </footer>
      </main>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
}
