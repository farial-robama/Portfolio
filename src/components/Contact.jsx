import React from 'react'
import { Mail, Phone, MessageCircle, Github, Linkedin, Send, MapPin } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}

export default function Contact() {
  const contactMethods = [
    { 
      icon: Mail, 
      label: "Email", 
      value: "farialrobama15@gmail.com",
      href: "mailto:farialrobama15@gmail.com",
      color: "text-blue-400"
    },
    { 
      icon: Phone, 
      label: "Phone", 
      value: "+880 1831 492958",
      href: "tel:+8801831492958",
      color: "text-green-400"
    },
    { 
      icon: MessageCircle, 
      label: "WhatsApp", 
      value: "+880 1308 794470",
      href: "https://wa.me/8801308794470",
      color: "text-emerald-400"
    }
  ]

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      username: "farial-robama",
      href: "https://github.com/farial-robama",
      color: "from-gray-400 to-gray-600"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      username: "farial-robama",
      href: "https://www.linkedin.com/in/farial-robama",
      color: "from-blue-400 to-blue-600"
    }
  ]

  return (
    <section id="contact" className="px-6 py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just a friendly chat!
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Contact Methods Card */}
          <Card className="relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-lg">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-100">Contact Methods</h3>
              </div>

              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    target={method.href.startsWith('http') ? "_blank" : undefined}
                    rel={method.href.startsWith('http') ? "noreferrer" : undefined}
                    className="flex items-start gap-4 p-3 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:bg-slate-900/70 hover:border-slate-600/50 transition-all duration-300 group/item"
                  >
                    <div className={`${method.color} mt-1 group-hover/item:scale-110 transition-transform duration-200`}>
                      <method.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-400 text-sm mb-1">{method.label}</p>
                      <p className="text-slate-200 font-medium break-all">{method.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Card>

          {/* Social Links Card */}
          <Card className="relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-lg">
                  <Github className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-100">Social Links</h3>
              </div>

              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:bg-slate-900/70 hover:border-slate-600/50 transition-all duration-300 group/item"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`bg-gradient-to-br ${social.color} p-3 rounded-lg group-hover/item:scale-110 transition-transform duration-200`}>
                        <social.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-200 font-semibold mb-1">{social.label}</p>
                        <p className="text-slate-400 text-sm truncate">@{social.username}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Location Info */}
              <div className="mt-6 pt-6 border-t border-slate-700/30">
                <div className="flex items-center gap-3 text-slate-400">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="text-sm">Based in Chattogram, Bangladesh</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Action CTA */}
        <div className="mt-8 text-center">
          <a
            href="mailto:farialrobama15@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
          >
            <Mail className="w-5 h-5" />
            Send me an email
          </a>
        </div>
      </div>
    </section>
  )
}