import React from 'react'
import { Code2, Palette, Users, Sparkles, Brain } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  )
}

function HighlightCard({ icon: Icon, title, description }) {
  return (
    <div className="group bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 rounded-xl p-5 hover:bg-slate-800/50 hover:border-slate-600/50 transition-all duration-300 hover:transform hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-lg group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-slate-200 font-semibold mb-2">{title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: "React Enthusiast",
      description: "Building modern web applications with React.js, focusing on clean component architecture and best practices."
    },
    {
      icon: Brain,
      title: "AI & ML Explorer",
      description: "Working on projects that integrate machine learning capabilities, exploring the intersection of AI and web development."
    },
    {
      icon: Palette,
      title: "Design to Code",
      description: "Converting Figma and XD designs into pixel-perfect, responsive interfaces with careful attention to detail."
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Eager to collaborate, learn from experienced developers, and contribute to team success."
    },
    {
      icon: Sparkles,
      title: "Quick Learner",
      description: "Constantly exploring new technologies and adapting to modern development practices and tools."
    }
  ]

  return (
    <section id="about" className="px-6 py-20 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column - Main Description */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <div className="space-y-4">
                <p className="text-slate-300 leading-relaxed">
                  I'm a passionate <span className="text-blue-400 font-semibold">Frontend Web Developer</span> eager to create beautiful, functional, and user-friendly web applications. My journey in programming began during my university years, and I'm excited to bring fresh ideas and dedication to the field.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  I specialize in React.js and enjoy the challenge of converting designs into pixel-perfect applications. Beyond web development, I'm also an <span className="text-purple-400 font-semibold">AI & ML enthusiast</span>, having worked on several projects that integrate machine learning capabilities into web applications.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  My approach to development emphasizes problem-solving, attention to detail, and continuous learning. As a fresh graduate, I bring enthusiasm, modern knowledge in both frontend and AI/ML technologies, and a strong willingness to grow and contribute to meaningful projects.
                </p>
              </div>
            </Card>
          </div>

          {/* Right Column - Focus Areas */}
          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-blue-500/10 to-purple-600/10 border-blue-500/20">
              <div className="text-center py-4">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  Fresh
                </div>
                <div className="text-slate-400 text-sm">Perspective & Energy</div>
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border-purple-500/20">
              <div className="text-center py-4">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  100%
                </div>
                <div className="text-slate-400 text-sm">Commitment to Learn</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => (
            <HighlightCard
              key={index}
              icon={highlight.icon}
              title={highlight.title}
              description={highlight.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}