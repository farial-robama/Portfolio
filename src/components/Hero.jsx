import React from 'react'
import { Download, Mail, Github, Linkedin, Sparkles, Code2, ArrowDown } from 'lucide-react'

function Button({ children, variant = "primary", onClick, className = "" }) {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
  const variants = {
    primary: "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105",
    secondary: "bg-slate-800 border-2 border-slate-700 hover:border-slate-600 text-slate-200 hover:bg-slate-700"
  }
  
  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}

export default function Hero() {
  const downloadCV = (e) => {
    e && e.preventDefault()
    const url = '/Farial_Robama-CV.pdf'
    const a = document.createElement('a')
    a.href = url
    a.download = 'Farial-Robama-CV.pdf'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const socialLinks = [
    { icon: Github, href: "https://github.com/farial-robama", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/farial-robama", label: "LinkedIn" },
    { icon: Mail, href: "mailto:farialrobama15@gmail.com", label: "Email" }
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 py-20 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-slate-300 text-sm">Available for opportunities</span>
            </div>

            {/* Greeting */}
            <h3 className="text-lg text-purple-400 mb-3 font-medium">Hi there, I'm</h3>
            
            {/* Name */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Farial Robama
              </span>
            </h1>

            {/* Title with Icon */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
              <Code2 className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl md:text-3xl text-slate-200 font-semibold">
                Frontend Web Developer
              </h2>
            </div>

            {/* Subtitle */}
            <p className="text-slate-400 text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
              Fresh CSE graduate with hands-on experience building real-world web applications using <span className="text-blue-400 font-semibold">React.js</span>, <span className="text-purple-400 font-semibold">Tailwind CSS</span>, and modern JavaScript. Passionate about creating beautiful, functional user interfaces and exploring <span className="text-pink-400 font-semibold">AI/ML</span> integration.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <a href="#contact">
                <Button>
                  <Mail className="w-4 h-4" />
                  Contact Me
                </Button>
              </a>
              <Button variant="secondary" onClick={downloadCV}>
                <Download className="w-4 h-4" />
                Download CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? "_blank" : undefined}
                  rel={social.href.startsWith('http') ? "noreferrer" : undefined}
                  className="group relative w-12 h-12 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-full flex items-center justify-center hover:border-purple-500/50 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative">
              {/* Floating gradient orbs */}
              <div className="absolute inset-0">
                <div className="absolute w-6 h-6 bg-blue-500 rounded-full top-8 left-8 animate-float opacity-60 blur-sm"></div>
                <div className="absolute w-5 h-5 bg-purple-500 rounded-full top-20 right-12 animate-float opacity-60 blur-sm" style={{animationDelay: '1s'}}></div>
                <div className="absolute w-6 h-6 bg-pink-500 rounded-full bottom-16 left-12 animate-float opacity-60 blur-sm" style={{animationDelay: '2s'}}></div>
                <div className="absolute w-4 h-4 bg-cyan-500 rounded-full bottom-8 right-8 animate-float opacity-60 blur-sm" style={{animationDelay: '1.5s'}}></div>
              </div>

              {/* Main gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 blur-2xl animate-pulse-slow"></div>
              
              {/* Secondary ring */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-500/20 to-blue-500/20 blur-xl"></div>

              {/* Image container */}
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 animate-spin-slow">
                  <div className="w-full h-full rounded-full bg-slate-900"></div>
                </div>
                <img 
                  className="relative w-full h-full rounded-full object-cover shadow-2xl border-4 border-slate-800" 
                  src="https://i.ibb.co.com/tgm2pwS/Farial.png" 
                  alt="Farial Robama" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about" className="flex flex-col items-center gap-2 text-slate-500 hover:text-slate-400 transition-colors duration-300">
            <span className="text-xs uppercase tracking-wider">Scroll Down</span>
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}