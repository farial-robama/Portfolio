import React from 'react'
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}

function ExperienceCard({ title, duration, company, location, description, responsibilities }) {
  return (
    <Card className="relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300 h-full">
      {/* Decorative gradient background */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/5 to-purple-600/5 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="relative">
        {/* Header with Icon */}
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 shrink-0">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-100 mb-2 leading-tight">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-slate-400 text-sm mb-1">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>{duration}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
              <span>{company}</span>
              {location && (
                <>
                  <span className="text-slate-600">•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-slate-400 text-sm font-normal">{location}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Key Responsibilities */}
        {responsibilities && responsibilities.length > 0 && (
          <>
            <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-4"></div>
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-3 font-semibold">Key Contributions</p>
              <ul className="space-y-2">
                {responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-400 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </Card>
  )
}

export default function Experience() {
  const experiences = [
    {
      title: "Project Management Associate",
      duration: "Mar 2025 – May 2025",
      company: "Excelerate",
      location: "Remote",
      description: "Coordinated cross-functional project workflows and managed team communications to ensure successful project delivery within established timelines.",
      responsibilities: [
        "Coordinated project workflows and task assignments across distributed teams",
        "Managed team communications and facilitated daily stand-ups",
        "Tracked project milestones and ensured timely delivery of deliverables",
        "Maintained project documentation and status reports"
      ]
    },
    {
      title: "Assistant Squad Leader (HR)",
      duration: "Feb 2025 – Jun 2025",
      company: "GAOTek Inc.",
      location: "Remote",
      description: "Supported HR operations and team coordination while facilitating smooth onboarding processes for remote team members.",
      responsibilities: [
        "Led team coordination and daily operational activities",
        "Facilitated onboarding processes for new remote team members",
        "Supported HR operations and maintained team communication channels",
        "Assisted in team performance tracking and reporting"
      ]
    }
  ]

  return (
    <section id="experience" className="px-6 py-20 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Building skills through hands-on professional roles and collaborative team environments
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={index}
              title={exp.title}
              duration={exp.duration}
              company={exp.company}
              location={exp.location}
              description={exp.description}
              responsibilities={exp.responsibilities}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-br from-blue-500/5 to-purple-600/5 border-blue-500/20">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Briefcase className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-semibold text-slate-200">Ready for New Opportunities</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Eager to bring my technical skills, project coordination experience, and passion for web development to a dynamic team environment.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}