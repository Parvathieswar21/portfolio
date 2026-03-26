/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Github, Linkedin, Mail, Phone, Moon, Sun, ChevronDown,
  ExternalLink, Code2, Database, Terminal, Award, BookOpen,
  Briefcase, User, Send, Download
} from 'lucide-react';

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b-0 rounded-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="font-display font-black text-xl tracking-tighter hover:text-blue-500 transition-colors">PY.</a>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-sm font-medium hover:text-blue-500 transition-colors">About</a>
              <a href="#skills" className="text-sm font-medium hover:text-blue-500 transition-colors">Skills</a>
              <a href="#training" className="text-sm font-medium hover:text-blue-500 transition-colors">Training</a>
              <a href="#projects" className="text-sm font-medium hover:text-blue-500 transition-colors">Projects</a>
              <a href="#education" className="text-sm font-medium hover:text-blue-500 transition-colors">Education</a>
              <a href="#certifications" className="text-sm font-medium hover:text-blue-500 transition-colors">Certificates</a>
              <a href="#contact" className="text-sm font-medium hover:text-blue-500 transition-colors">Contact</a>
            </div>
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob dark:bg-blue-500/10"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 dark:bg-purple-500/10"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-500 font-medium tracking-widest uppercase mb-4">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-display font-black mb-6 tracking-tight">
              Parvathieswar <br className="md:hidden" />
              <span className="text-gradient">Yarlagadda</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto font-light">
              Data Science & DevOps Enthusiast
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="#projects" className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2">
                View My Work <ChevronDown size={18} />
              </a>
              <a href="#contact" className="px-8 py-3 rounded-full glass-card hover:bg-slate-100 dark:hover:bg-white/10 font-medium transition-all flex items-center gap-2">
                Contact Me <Send size={18} />
              </a>
              <a href="https://drive.google.com/file/d/1JxdLw-9fGm1nLOVejAeZ4AWH6JCBpmb_/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="px-8 py-3 rounded-full glass-card hover:bg-slate-100 dark:hover:bg-white/10 font-medium transition-all flex items-center gap-2">
                <Download size={18} /> Download CV
              </a>
            </div>

            <div className="mt-12 flex justify-center gap-6">
              <a href="https://github.com/Parvathieswar21" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/parvathieswar-yarlagadda-a23128298/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="mailto:eeswarnaidu572@gmail.com" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-4 mb-12">
              <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
              <h2 className="text-3xl font-display font-black flex items-center gap-2">
                <User className="text-blue-500" /> About Me
              </h2>
              <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn delay={0.2}>
              <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 relative z-10">
                  Motivated Computer Science student with strong foundations in Data Structures, Data Science, and DevOps. Passionate about solving real-world problems using data-driven approaches and building secure, scalable systems.
                </p>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mt-4 relative z-10">
                  I thrive in environments where I can apply my analytical skills to extract insights from data while ensuring the underlying infrastructure is robust and efficient.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-display font-black text-blue-500 mb-2">300+</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Hours of Coding</p>
                </div>
                <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-display font-black text-purple-500 mb-2">4+</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Professional Certs</p>
                </div>
                <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-display font-black text-blue-500 mb-2">3</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Major Projects</p>
                </div>
                <div className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300">
                  <h3 className="text-4xl font-display font-black text-amber-500 mb-2">94%</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Academic Score</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-100/50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-4 mb-16">
              <h2 className="text-3xl font-display font-black flex items-center gap-2">
                <Code2 className="text-blue-500" /> Technical Arsenal
              </h2>
              <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Programming",
                icon: <Terminal className="text-blue-500 mb-4" size={32} />,
                skills: ["C++", "Java", "C", "DSA"]
              },
              {
                title: "Frameworks & Libs",
                icon: <Code2 className="text-purple-500 mb-4" size={32} />,
                skills: ["HTML", "CSS", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"]
              },
              {
                title: "Tools & Platforms",
                icon: <Database className="text-blue-500 mb-4" size={32} />,
                skills: ["MySQL", "Power BI", "Excel", "GitHub"]
              },
              {
                title: "Soft Skills",
                icon: <User className="text-amber-500 mb-4" size={32} />,
                skills: ["Problem Solving", "Time Management", "Team Player"]
              }
            ].map((category, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="glass-card p-6 rounded-3xl h-full hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 group">
                  {category.icon}
                  <h3 className="text-xl font-display font-black mb-4 group-hover:text-blue-500 transition-colors">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section id="training" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-4 mb-16">
              <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
              <h2 className="text-3xl font-display font-black flex items-center gap-2">
                <Terminal className="text-blue-500" /> Training & Courses
              </h2>
            </div>
          </FadeIn>
          
          <div className="max-w-4xl mx-auto">
            {[
              {
                title: "C++ Programming (OOPs & DSA)",
                org: "CSE Pathshala",
                score: "Training",
                desc: "An intensive training program focusing on core Data Structures and Algorithms including Linked Lists, Arrays, Stacks, Queues, Trees, and Graphs. Deep-dived into advanced Sorting & Searching techniques and Object-Oriented Programming (OOP) paradigms in C++ such as Inheritance, Polymorphism, and Encapsulation.",
              }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="glass-card p-8 rounded-3xl flex flex-col md:flex-row items-start gap-6 hover:scale-[1.02] transition-transform duration-300 border-2 dark:border-white/20">
                  <div className="p-4 bg-blue-50 dark:bg-blue-500/10 text-blue-500 rounded-2xl shrink-0">
                    <Terminal size={32} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-2 gap-4">
                       <div>
                         <h3 className="text-2xl font-display font-black mb-1">{item.title}</h3>
                         <p className="text-slate-500 font-medium mb-4">{item.org}</p>
                       </div>
                       <span className="text-sm font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-full whitespace-nowrap self-start">
                         {item.score}
                       </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-slate-100/50 dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-4 mb-16">
              <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
              <h2 className="text-3xl font-display font-black flex items-center gap-2">
                <Briefcase className="text-blue-500" /> Featured Projects
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Secure File Management System",
                desc: "Developed a secure system for file upload, storage, and management with robust authentication and access control.",
                tags: ["Security", "File Management", "Access Control"],
                features: ["Upload/Download", "Delete with validation", "Data privacy"],
                image: "/project-1.png"
              },
              {
                title: "Excel Dashboard – Commodity Price",
                desc: "Built an interactive dashboard to track commodity prices using Power Query and Pivot Tables for real-time insights.",
                tags: ["Excel", "Power Query", "Data Analysis"],
                features: ["Interactive charts", "Slicers", "Real-time updates"],
                image: "/project-2.png"
              },
              {
                title: "NHAI Toll Plaza Analysis",
                desc: "Created a comprehensive Power BI dashboard for state & district analysis to generate insights for infrastructure planning.",
                tags: ["Power BI", "Data Viz", "KPIs"],
                features: ["Maps integration", "KPI tracking", "Advanced filters"],
                image: "/project-3.png"
              }
            ].map((project, idx) => (
              <FadeIn key={idx} delay={idx * 0.2}>
                <div className="glass-card rounded-3xl overflow-hidden group h-full flex flex-col hover:scale-105 transition-transform duration-300">
                  <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900 relative overflow-hidden">
                    <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a href="#" className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
                        <ExternalLink size={24} />
                      </a>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-display font-black mb-2 group-hover:text-blue-500 transition-colors">{project.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-1">{project.desc}</p>
                    <div className="space-y-4">
                      <ul className="text-sm text-slate-500 dark:text-slate-400 space-y-1">
                        {project.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                            {feat}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-white/10">
                        {project.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="text-xs font-medium text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-500/10 px-2 py-1 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 bg-slate-100/50 dark:bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Education Timeline */}
            <div>
              <FadeIn>
                <h2 className="text-2xl font-display font-black flex items-center gap-2 mb-8">
                  <BookOpen className="text-blue-500" /> Education
                </h2>
              </FadeIn>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
                {[
                  {
                    title: "B.Tech CSE",
                    org: "Lovely Professional University",
                    score: "CGPA: 6.45",
                    desc: undefined
                  },
                  {
                    title: "Intermediate",
                    org: "Sri Chaitanya Junior College",
                    score: "94.1%",
                    desc: undefined
                  },
                  {
                    title: "Matriculation",
                    org: "Raghava Vidhya Nilayam",
                    score: "99%",
                    desc: undefined
                  }
                ].map((item, idx) => (
                  <FadeIn key={idx} delay={idx * 0.1} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-[#0a0a0a] bg-blue-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <BookOpen size={16} />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-black font-display text-lg">{item.title}</h3>
                        <span className="text-sm font-medium text-blue-500 bg-blue-50 dark:bg-blue-500/10 px-2 py-1 rounded">{item.score}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">{item.org}</p>
                      {item.desc && <p className="text-sm text-slate-500 mt-2">{item.desc}</p>}
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-4 mb-16">
              <h2 className="text-3xl font-display font-black flex items-center gap-2">
                <Award className="text-purple-500" /> Certifications & Achievements
              </h2>
              <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10"></div>
            </div>
          </FadeIn>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="space-y-4">
              {[
                { title: "Oracle Cloud Infrastructure (OCI) Networking Professional", image: "/cert-network.jpg", issueYear: "2025", link: "/cert-network.jpg" },
                { title: "OCI AI Foundations Associate", image: "/cert-ai.jpg", issueYear: "2025", link: "/cert-ai.jpg" }
              ].map((cert, idx) => {
                const innerContent = (
                  <div className="glass-card p-5 rounded-xl flex items-center gap-5 hover:border-purple-500/50 hover:scale-[1.02] transition-all duration-300 group cursor-pointer border-2 dark:border-white/10">
                    <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-500 group-hover:scale-110 transition-transform shrink-0">
                      <Award size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-tight">{cert.title}</p>
                      <p className="text-xs text-slate-500 mt-1">Issued {cert.issueYear}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                      <ExternalLink size={18} />
                    </div>
                  </div>
                );

                return (
                  <FadeIn key={idx} delay={idx * 0.1}>
                    {cert.link ? (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" className="block outline-none">
                        {innerContent}
                      </a>
                    ) : (
                      innerContent
                    )}
                  </FadeIn>
                );
              })}
            </div>
            
            <div className="space-y-4">
              {[
                { 
                  title: "Oracle Database @AWS Architect Professional", 
                  image: "/cert-aws.jpg", 
                  issueYear: "2025",
                  link: "https://drive.google.com/file/d/1tx8pnR9ScyVz8ymtrFrgaa3dfDa1uYby/view?usp=drive_link"
                },
                { 
                  title: "Oracle Autonomous Database Cloud Professional", 
                  image: "/cert-db.png", 
                  issueYear: "2025",
                  link: "https://drive.google.com/file/d/10WiB-s9twbOavn_ydzOebforOzoVp8Vm/view?usp=drive_link"
                }
              ].map((cert, idx) => {
                const innerContent = (
                  <div className="glass-card p-5 rounded-xl flex items-center gap-5 hover:border-purple-500/50 hover:scale-[1.02] transition-all duration-300 group border-2 dark:border-white/10 cursor-pointer">
                    <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-500 group-hover:scale-110 transition-transform shrink-0">
                      <Award size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-tight">{cert.title}</p>
                      <p className="text-xs text-slate-500 mt-1">Issued {cert.issueYear}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                      <ExternalLink size={18} />
                    </div>
                  </div>
                );

                return (
                  <FadeIn key={idx + 2} delay={(idx + 2) * 0.1}>
                    {cert.link ? (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" className="block outline-none">
                        {innerContent}
                      </a>
                    ) : (
                      innerContent
                    )}
                  </FadeIn>
                );
              })}
            </div>
          </div>
          
          <div className="max-w-5xl mx-auto mt-8">
            <FadeIn delay={0.4}>
              <div className="glass-card p-8 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-2 border-blue-500/20 text-center">
                <h3 className="font-display font-black text-xl mb-3 flex items-center justify-center gap-2">
                  <Award className="text-amber-500" /> Key Achievement
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg">
                  Completed <strong className="text-slate-900 dark:text-white">300+ hours</strong> of rigorous coding in the FreeCodeCamp Responsive Web Design curriculum.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/20 rounded-t-full filter blur-3xl opacity-50 dark:bg-blue-500/10 pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-display font-black mb-4">Get In Touch</h2>
              <p className="text-slate-600 dark:text-slate-400">Looking for opportunities in Data Science and DevOps. Let's connect!</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="glass-card p-8 rounded-3xl">
              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <a href="mailto:eeswarnaidu572@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <div className="p-3 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-medium text-slate-900 dark:text-white truncate">eeswarnaidu572@gmail.com</p>
                  </div>
                </a>
                <a href="tel:9494570096" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                  <div className="p-3 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <p className="font-medium text-slate-900 dark:text-white">9494570096</p>
                  </div>
                </a>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0f0f0f] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0f0f0f] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0f0f0f] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow resize-none" placeholder="How can we work together?"></textarea>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors flex items-center justify-center gap-2">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200 dark:border-white/10 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Parvathieswar Yarlagadda. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
