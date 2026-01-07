import React, { useState } from 'react'
import { Code2, Server, Database, Wrench, Brain, Sparkles } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}

function SkillCard({ icon: Icon, title, items, color }) {
  const [isHovered, setIsHovered] = useState(false)
  
  const colorClasses = {
    blue: {
      gradient: "from-blue-500 to-cyan-500",
      border: "border-blue-500/20",
      text: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    purple: {
      gradient: "from-purple-500 to-pink-500",
      border: "border-purple-500/20",
      text: "text-purple-400",
      bg: "bg-purple-500/10"
    },
    green: {
      gradient: "from-green-500 to-emerald-500",
      border: "border-green-500/20",
      text: "text-green-400",
      bg: "bg-green-500/10"
    },
    orange: {
      gradient: "from-orange-500 to-red-500",
      border: "border-orange-500/20",
      text: "text-orange-400",
      bg: "bg-orange-500/10"
    },
    pink: {
      gradient: "from-pink-500 to-rose-500",
      border: "border-pink-500/20",
      text: "text-pink-400",
      bg: "bg-pink-500/10"
    }
  }
  
  const colors = colorClasses[color] || colorClasses.blue

  return (
    <Card 
      className={`relative overflow-hidden group hover:border-slate-600/50 transition-all duration-300 ${colors.border}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Decorative gradient background */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colors.gradient} opacity-5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`${colors.bg} p-2.5 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className={`w-5 h-5 ${colors.text}`} />
          </div>
          <h3 className="text-lg font-bold text-slate-100">{title}</h3>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {items.map((skill, index) => (
            <span 
              key={skill}
              className="px-3 py-1.5 bg-slate-700/40 border border-slate-600/40 rounded-lg text-slate-300 text-sm hover:bg-slate-700/60 hover:border-slate-600/60 hover:-translate-y-0.5 transition-all duration-200"
              style={{
                animation: isHovered ? `fadeInUp 0.3s ease-out ${index * 0.05}s both` : 'none'
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: "Frontend",
      items: ["React.js", "React Router", "Tailwind CSS", "DaisyUI", "Framer Motion", "Chart.js", "Recharts"],
      color: "blue"
    },
    {
      icon: Server,
      title: "Backend & APIs",
      items: ["Node.js", "Express.js", "RESTful API", "Firebase Auth", "JWT"],
      color: "purple"
    },
    {
      icon: Database,
      title: "Databases",
      items: ["MongoDB", "PostgreSQL", "MySQL"],
      color: "green"
    },
    {
      icon: Wrench,
      title: "Tools & DevOps",
      items: ["Git & GitHub", "Vite", "NPM", "Firebase Hosting", "Vercel"],
      color: "orange"
    },
    {
      icon: Brain,
      title: "AI & ML",
      items: ["Python", "TensorFlow", "Machine Learning", "Model Integration"],
      color: "pink"
    }
  ]

  return (
    <section id="skills" className="px-6 py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              items={category.items}
              color={category.color}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-br from-slate-800/30 to-slate-900/30 border-slate-700/30">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg font-semibold text-slate-200">Always Learning</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Constantly expanding my skill set and staying updated with the latest technologies, frameworks, and industry best practices.
            </p>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}