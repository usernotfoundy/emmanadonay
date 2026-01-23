import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Briefcase, User, MessageSquare, Moon, Sun, Palette } from 'lucide-react';
import invest_thumbnail from './assets/INvest_thumbnail2.jpg';

// Data
const projects = [
  {
    id: 1,
    title: "Stallion Notes",
    description: "Thesis project: A web application that enables MMSU students to buy and sell second-hand books through photo-based listings and a social-media-style feed.",
    image: "https://www.mmsu.edu.ph/images/mmsu.png",
    tech: ["Python", "Django REST Framework", "MySQL", "React", "Tailwind CSS", "Material UI"],
    github: "https://github.com/usernotfoundy/Stallion-Notes--BE",
    // live: "https://invest.ilocosnorte.gov.ph/"
  },
  {
    id: 2,
    title: "INvest Website",
    description: "Official INvest Office website of the Provincial Government of Ilocos Norte to promote investments and provide information to potential investors.",
    image: invest_thumbnail,
    tech: ["PHP", "Laravel", "MySQL", "Pinia.js", "Vue.js", "Tailwind CSS", "Power BI", "Docker", "Debian Linux"],
    // github: "https://github.com",
    live: "https://invest.ilocosnorte.gov.ph/"
  },
];

const experiences = [
  {
    id: 1,
    title: "Back-End Developer Intern (OJT)",
    company: "Bitverse Corporation",
    period: "July 2023 - August 2023",
    description: "Contributed to projects while learning back-end development. Gained experience using the Django REST framework to create server-side APIs for web applications. Acquired skills in database management with XAMPP MySQL, including creating relationships and applying normalization for database optimization. "
  },
  {
    id: 2,
    title: "Bachelor of Science in Computer Science",
    company: "Mariano Marcos State University - College of Computer and Information Sciences",
    period: "July 2024",
    description: "Graduated with a Bachelor of Science in Computer Science, with hands-on experience in software development, web technologies, and academic projects including a full-stack web application thesis (Stallion Notes)."
  },
  {
    id: 3,
    title: "Collections Specialist 1",
    company: "SP Madrid & Associates Law Firm (PITX)",
    period: "September 2024 - March 2025",
    description: "Managed and processed collections while working with financial data. Experienced in using Excel and Google Sheets for data organization, reporting, and tracking payments. Developed an interest in data analysis by working with daily reports and improving work processes."
  },
  {
    id: 4,
    title: "Computer Programmer",
    company: "Provincial Government of Ilocos Norte – DOST Sustainable Smart City Project (SSCP)",
    period: "May 2025 - December 2025",
    bullets: [
      "Contributed to the DOST Sustainable Smart City Project (SSCP) in partnership with MMSU-CCIS.",
      "Handled backend development and public data processing for the INvest Office website, including the development of a CMS for data input by multiple government agencies, data cleaning and preparation, and integration with Power BI dashboards for government reporting and visualization."
    ]
  }

];

const skills = [
  "PHP",
  "Laravel",
  "JavaScript",
  "React.js",
  "Inertia.js",
  "Docker",
  "MySQL",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "RESTful APIs",
  "Power BI",
];

// Theme colors with complete class names
const themes = {
  emerald: {
    name: 'Forest Green',
    color: 'bg-emerald-500',
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600',
    border: 'border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400',
    hover: 'hover:text-emerald-600 dark:hover:text-emerald-400',
    badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300',
    borderAccent: 'border-emerald-600 dark:border-emerald-400',
    gradient: 'bg-gradient-to-br from-emerald-50 to-teal-100 dark:from-gray-800 dark:to-emerald-900',
    icon: 'text-emerald-600 dark:text-emerald-400'
  },
  blue: {
    name: 'Ocean Blue',
    color: 'bg-blue-500',
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600',
    border: 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400',
    hover: 'hover:text-blue-600 dark:hover:text-blue-400',
    badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
    borderAccent: 'border-blue-600 dark:border-blue-400',
    gradient: 'bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-blue-900',
    icon: 'text-blue-600 dark:text-blue-400'
  },
  purple: {
    name: 'Royal Purple',
    color: 'bg-purple-500',
    text: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600',
    border: 'border-purple-600 dark:border-purple-400 text-purple-600 dark:text-purple-400',
    hover: 'hover:text-purple-600 dark:hover:text-purple-400',
    badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
    borderAccent: 'border-purple-600 dark:border-purple-400',
    gradient: 'bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-800 dark:to-purple-900',
    icon: 'text-purple-600 dark:text-purple-400'
  },
  rose: {
    name: 'Sunset Rose',
    color: 'bg-rose-500',
    text: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-600 hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600',
    border: 'border-rose-600 dark:border-rose-400 text-rose-600 dark:text-rose-400',
    hover: 'hover:text-rose-600 dark:hover:text-rose-400',
    badge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-800 dark:text-rose-300',
    borderAccent: 'border-rose-600 dark:border-rose-400',
    gradient: 'bg-gradient-to-br from-rose-50 to-orange-100 dark:from-gray-800 dark:to-rose-900',
    icon: 'text-rose-600 dark:text-rose-400'
  },
  amber: {
    name: 'Golden Amber',
    color: 'bg-amber-500',
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600',
    border: 'border-amber-600 dark:border-amber-400 text-amber-600 dark:text-amber-400',
    hover: 'hover:text-amber-600 dark:hover:text-amber-400',
    badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300',
    borderAccent: 'border-amber-600 dark:border-amber-400',
    gradient: 'bg-gradient-to-br from-amber-50 to-yellow-100 dark:from-gray-800 dark:to-amber-900',
    icon: 'text-amber-600 dark:text-amber-400'
  },
  cyan: {
    name: 'Sky Cyan',
    color: 'bg-cyan-500',
    text: 'text-cyan-600 dark:text-cyan-400',
    bg: 'bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-600',
    border: 'border-cyan-600 dark:border-cyan-400 text-cyan-600 dark:text-cyan-400',
    hover: 'hover:text-cyan-600 dark:hover:text-cyan-400',
    badge: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300',
    borderAccent: 'border-cyan-600 dark:border-cyan-400',
    gradient: 'bg-gradient-to-br from-cyan-50 to-sky-100 dark:from-gray-800 dark:to-cyan-900',
    icon: 'text-cyan-600 dark:text-cyan-400'
  }
};

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('emerald');
  const [themePickerOpen, setThemePickerOpen] = useState(false);

  const shortname = "Emman Adonay";
  const fullname = "Emmanuel R. Adonay, II";

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true';
    const savedTheme = localStorage.getItem('theme') || 'emerald';
    setDarkMode(savedMode);
    setCurrentTheme(savedTheme);

    // Add custom animations to document
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeInLeft {
        from {
          opacity: 0;
          transform: translateX(-30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes fadeInRight {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      
      @keyframes bounceSlow {
        0%, 100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-10px);
        }
      }
      
      @keyframes pulseSlow {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }
      
      .animate-fade-in-up {
        animation: fadeInUp 0.8s ease-out forwards;
      }
      
      .animate-fade-in-left {
        animation: fadeInLeft 0.8s ease-out forwards;
      }
      
      .animate-fade-in-right {
        animation: fadeInRight 0.8s ease-out forwards;
      }
      
      .animate-fade-in {
        animation: fadeIn 0.8s ease-out forwards;
      }
      
      .animate-bounce-slow {
        animation: bounceSlow 3s ease-in-out infinite;
      }
      
      .animate-pulse-slow {
        animation: pulseSlow 3s ease-in-out infinite;
      }
      
      .animation-delay-200 {
        animation-delay: 0.2s;
        opacity: 0;
      }
      
      .animation-delay-400 {
        animation-delay: 0.4s;
        opacity: 0;
      }
      
      .animation-delay-600 {
        animation-delay: 0.6s;
        opacity: 0;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const theme = themes[currentTheme];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-md fixed w-full top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className={`text-2xl font-bold ${theme.text}`}>{shortname}</div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className={`text-gray-700 dark:text-gray-300 ${theme.hover} transition`}>About</button>
              <button onClick={() => scrollToSection('projects')} className={`text-gray-700 dark:text-gray-300 ${theme.hover} transition`}>Projects</button>
              <button onClick={() => scrollToSection('experience')} className={`text-gray-700 dark:text-gray-300 ${theme.hover} transition`}>Experience</button>
              <button onClick={() => scrollToSection('contact')} className={`text-gray-700 dark:text-gray-300 ${theme.hover} transition`}>Contact</button>

              {/* Theme Picker */}
              <div className="relative">
                <button
                  onClick={() => setThemePickerOpen(!themePickerOpen)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                  aria-label="Choose theme"
                >
                  <Palette size={20} />
                </button>

                {themePickerOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50">
                    {Object.entries(themes).map(([key, t]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setCurrentTheme(key);
                          setThemePickerOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-3 ${currentTheme === key ? 'bg-gray-100 dark:bg-gray-700' : ''
                          }`}
                      >
                        <div className={`w-4 h-4 rounded-full ${t.color}`}></div>
                        <span className="text-gray-700 dark:text-gray-300">{t.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              <button
                onClick={() => setThemePickerOpen(!themePickerOpen)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                aria-label="Choose theme"
              >
                <Palette size={20} />
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 dark:text-gray-300"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => scrollToSection('about')} className={`block w-full text-left text-gray-700 dark:text-gray-300 ${theme.hover}`}>About</button>
              <button onClick={() => scrollToSection('projects')} className={`block w-full text-left text-gray-700 dark:text-gray-300 ${theme.hover}`}>Projects</button>
              <button onClick={() => scrollToSection('experience')} className={`block w-full text-left text-gray-700 dark:text-gray-300 ${theme.hover}`}>Experience</button>
              <button onClick={() => scrollToSection('contact')} className={`block w-full text-left text-gray-700 dark:text-gray-300 ${theme.hover}`}>Contact</button>
            </div>
          </div>
        )}

        {/* Mobile Theme Picker */}
        {themePickerOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700">
            <div className="px-4 py-3 space-y-2">
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Choose Theme</p>
              {Object.entries(themes).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => {
                    setCurrentTheme(key);
                    setThemePickerOpen(false);
                  }}
                  className={`w-full px-4 py-2 rounded-lg text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-3 ${currentTheme === key ? 'bg-gray-100 dark:bg-gray-700' : ''
                    }`}
                >
                  <div className={`w-4 h-4 rounded-full ${t.color}`}></div>
                  <span className="text-gray-700 dark:text-gray-300">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className={`pt-32 pb-20 px-4 ${theme.gradient} transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in-up">
            Hi, I'm <span className={theme.text}>{fullname}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 animate-fade-in-up animation-delay-200">
            Full Stack Developer | React & Laravel | Web Apps | APIs | Docker
          </p>
          <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-400">
            <a
              href="/ADONAY_EMMANUEL_RESUME.pdf"
              download
              className={`${theme.bg} text-white px-8 py-3 rounded-lg transition-all duration-300 font-semibold transform hover:scale-105 hover:shadow-xl inline-block`}
            >
              Download Resume
            </a>

            <button
              onClick={() => scrollToSection('contact')}
              className={`border-2 ${theme.border} px-8 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800/30 transition-all duration-300 font-semibold transform hover:scale-105`}
            >
              Contact Me
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12 animate-fade-in-left">
            <User className={`${theme.icon} animate-bounce-slow`} size={32} />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">About Me</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-fade-in-left animation-delay-200">
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                Computer Science graduate and experienced Software Developer with a strong background in building scalable web applications, modern web technologies, and data-driven solutions. Proven ability to design, develop, and maintain systems that deliver real-world impact.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                Passionate about thriving in dynamic environments where I can leverage my technical expertise, contribute to high-value projects, and continuously advance my skills while fostering meaningful professional collaborations.
              </p>
            </div>

            <div className="animate-fade-in-right animation-delay-400">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className={`${theme.badge} px-4 py-2 rounded-full text-sm font-medium transform hover:scale-110 transition-transform duration-200 cursor-default`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12 animate-fade-in">
            <Code className={`${theme.icon} animate-pulse-slow`} size={32} />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[...projects].reverse().map((project, index) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group animate-fade-in-up transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded text-sm transform hover:scale-105 transition-transform duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 text-gray-700 dark:text-gray-300 ${theme.hover} transition-all duration-200 transform hover:translate-x-1`}
                      >
                        <Github size={20} />
                        <span>Code</span>
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 text-gray-700 dark:text-gray-300 ${theme.hover} transition-all duration-200 transform hover:translate-x-1`}
                      >
                        <ExternalLink size={20} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-white dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12 animate-fade-in">
            <Briefcase className={`${theme.icon} animate-bounce-slow`} size={32} />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Work Experience</h2>
          </div>

          <div className="space-y-8">
            {[...experiences].reverse().map((exp, index) => (
              <div
                key={exp.id}
                className={`bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl border-l-4 ${theme.borderAccent} hover:shadow-lg transition-all duration-300 animate-fade-in-right transform hover:translate-x-2`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                    <p className={`text-lg ${theme.text} font-semibold`}>{exp.company}</p>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400 font-medium mt-2 md:mt-0">{exp.period}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {exp.description && (
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {exp.description}
                    </p>
                  )}

                  {/* Bullet responsibilities */}
                  {exp.bullets && (
                    <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700 dark:text-gray-300">
                      {exp.bullets.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-4 ${theme.gradient} transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in">
            <MessageSquare className={`${theme.icon} animate-pulse-slow`} size={32} />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Get In Touch</h2>
          </div>

          <p className="text-xl text-gray-700 dark:text-gray-300 mb-12 animate-fade-in animation-delay-200">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>

          <div className="flex justify-center gap-6 mb-8 animate-fade-in-up animation-delay-400">
            <a
              href="mailto:adonayemmanuelii@gmail.com"
              className={`flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 ${theme.hover} transform hover:scale-110 hover:-translate-y-1`}
            >
              <Mail size={24} />
              <span className="font-semibold">Email</span>
            </a>
            <a
              href="https://github.com/usernotfoundy"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 ${theme.hover} transform hover:scale-110 hover:-translate-y-1`}
            >
              <Github size={24} />
              <span className="font-semibold">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/emman-adonay/"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 ${theme.hover} transform hover:scale-110 hover:-translate-y-1`}
            >
              <Linkedin size={24} />
              <span className="font-semibold">LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-8 px-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 dark:text-gray-500">
            © 2026 Emmanuel Adonay II. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;