import React from 'react'
import { Code2, Calendar, Award, CheckCircle2, Rocket } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}

function TrainingCard({ icon: Icon, title, duration, organization, description, skills, status }) {
  return (
    <Card className="relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300 h-full">
      {/* Decorative gradient background */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/5 to-purple-600/5 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-white" />
          </div>
          {status && (
            <span className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-xs font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              {status}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-100 mb-3 leading-tight">
          {title}
        </h3>

        {/* Duration and Organization */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Calendar className="w-4 h-4 text-purple-400" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-400" />
            <span className="text-slate-300 font-semibold text-sm">{organization}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Skills/Technologies */}
        {skills && skills.length > 0 && (
          <>
            <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-4"></div>
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-3 font-semibold">Key Technologies</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-2.5 py-1 bg-slate-700/30 border border-slate-600/30 rounded-md text-slate-300 text-xs hover:bg-slate-700/50 hover:border-slate-600/50 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  )
}

export default function Training() {
  const trainings = [
    {
      icon: Rocket,
      title: "Web Development Bootcamp",
      duration: "July 01, 2025 – Present",
      organization: "Programming Hero",
      description: "Comprehensive full-stack web development training with focus on building production-ready applications. Learning modern development workflows, clean architecture principles, and industry best practices through hands-on projects.",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"],
      status: "In Progress"
    },
    {
      icon: Code2,
      title: "EDGE Training on Frontend Development",
      duration: "Nov 2024 – Jan 2025",
      organization: "EDGE Project – ICT Division (React.js Specialization)",
      description: "Intensive frontend development program focusing on React.js ecosystem. Gained expertise in building scalable component architectures, managing application state, and creating responsive user interfaces with performance optimization.",
      skills: ["React.js", "State Management", "REST APIs", "Responsive Design", "Performance Optimization"],
      status: "Completed"
    }
  ]

  return (
    <section id="training" className="px-6 py-20 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Training & Development
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Continuous learning and professional development in modern web technologies
          </p>
        </div>

        {/* Training Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {trainings.map((training, index) => (
            <TrainingCard
              key={index}
              icon={training.icon}
              title={training.title}
              duration={training.duration}
              organization={training.organization}
              description={training.description}
              skills={training.skills}
              status={training.status}
            />
          ))}
        </div>

        {/* Optional: Learning Commitment */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-blue-500/5 to-purple-600/5 border-blue-500/20">
            <div className="flex items-center justify-center gap-3 mb-3">
              <CheckCircle2 className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-semibold text-slate-200">Commitment to Growth</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Actively pursuing continuous learning through structured programs, hands-on projects, and staying updated with the latest industry trends and best practices.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}