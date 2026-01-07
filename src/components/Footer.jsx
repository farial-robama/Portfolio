import React from 'react'
import { Github, Linkedin, Mail, Heart, ArrowUp, Code } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socialLinks = [
    { icon: Github, href: "https://github.com/farial-robama", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/farial-robama", label: "LinkedIn" },
    { icon: Mail, href: "mailto:farialrobama15@gmail.com", label: "Email" }
  ]

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" }
  ]

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800/50">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-transparent pointer-events-none"></div>
      
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Farial Robama
              </h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Computer Science student passionate about web development and creating innovative solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-slate-200 font-semibold">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-slate-400 text-sm hover:text-purple-400 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect Section */}
          <div className="space-y-4">
            <h4 className="text-slate-200 font-semibold">Connect With Me</h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? "_blank" : undefined}
                  rel={social.href.startsWith('http') ? "noreferrer" : undefined}
                  aria-label={social.label}
                  className="group w-10 h-10 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 hover:border-transparent transition-all duration-300 hover:scale-110"
                >
                  <social.icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
                </a>
              ))}
            </div>
            <p className="text-slate-400 text-sm">
              Feel free to reach out for collaborations!
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm flex items-center gap-2">
            © 2026 Farial Robama. Made with 
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <span className="text-slate-500 text-xs">Built with React & Tailwind CSS</span>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 hover:border-transparent transition-all duration-300 hover:scale-110 group"
            >
              <ArrowUp className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors duration-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-gradient-to-t from-purple-500/10 to-transparent blur-3xl pointer-events-none"></div>
    </footer>
  )
}