import React from 'react'
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Code } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}

export default function Education() {
  const achievements = [
    { icon: Award, label: "CGPA", value: "3.47 / 4.00" },
    { icon: BookOpen, label: "Focus Areas", value: "Web Dev & AI/ML" },
    { icon: Code, label: "Key Projects", value: "Frontend & ML Integration" }
  ]

  return (
    <section id="education" className="px-6 py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Education Card */}
        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300">
            {/* Decorative gradient background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
            
            <div className="relative">
              {/* Header with Icon */}
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-100 mb-2">
                    BSc in Computer Science & Engineering
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>2020 – 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>Premier University, Chattogram</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-6"></div>

              {/* Achievements Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                {achievements.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-slate-900/50 border border-slate-700/30 rounded-lg p-4 hover:bg-slate-900/70 hover:border-slate-600/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <item.icon className="w-5 h-5 text-purple-400" />
                      <span className="text-slate-400 text-sm">{item.label}</span>
                    </div>
                    <p className="text-slate-200 font-semibold">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Relevant Coursework (Optional) */}
              <div className="mt-6 pt-6 border-t border-slate-700/30">
                <h4 className="text-slate-300 font-semibold mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Data Structures', 'Algorithms', 'Web Technologies', 'Database Systems', 'Machine Learning', 'Software Engineering'].map((course, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-slate-700/30 border border-slate-600/30 rounded-full text-slate-300 text-sm hover:bg-slate-700/50 transition-colors duration-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}