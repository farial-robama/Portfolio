import React from 'react'
import { ExternalLink, Github, Sparkles, Layers } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl ${className}`}>
      {children}
    </div>
  )
}

function ProjectCard({ image, title, description, tech, live, github, featured }) {
  return (
    <Card className="group relative overflow-hidden hover:border-slate-600/50 transition-all duration-300 h-full flex flex-col">
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-gradient-to-r from-yellow-500/90 to-orange-500/90 backdrop-blur-sm rounded-full flex items-center gap-1.5 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span className="text-white text-xs font-bold">Featured</span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-56 overflow-hidden rounded-t-xl bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 group-hover:opacity-0 transition-opacity duration-300"></div>
        <img 
          src={image} 
          alt={`${title} Screenshot`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
          {live && (
            <a 
              href={live} 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold flex items-center gap-2 hover:scale-105 transition-transform duration-200 shadow-lg"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          {github && (
            <a 
              href={github} 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-2 bg-slate-800 border-2 border-slate-600 text-slate-200 rounded-lg font-semibold flex items-center gap-2 hover:bg-slate-700 hover:scale-105 transition-all duration-200 shadow-lg"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Tech Stack */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-purple-400" />
            <span className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Tech Stack</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {tech.map((item, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-slate-700/40 border border-slate-600/40 rounded-lg text-slate-300 text-xs font-medium hover:bg-slate-700/60 hover:border-slate-600/60 transition-all duration-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Links for mobile/desktop fallback */}
        <div className="mt-4 pt-4 border-t border-slate-700/30 flex gap-3 lg:hidden">
          {live && (
            <a 
              href={live} 
              target="_blank" 
              rel="noreferrer"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold text-center flex items-center justify-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          {github && (
            <a 
              href={github} 
              target="_blank" 
              rel="noreferrer"
              className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 text-slate-200 rounded-lg font-semibold text-center flex items-center justify-center gap-2 hover:bg-slate-600 transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </Card>
  )
}

export default function Projects() {
  const projects = [
    {
      image: "https://i.ibb.co.com/C5KT0Ngv/Ticketbari.png",
      title: "TicketBari",
      description: "Full-scale online ticket booking platform built with MERN Stack featuring role-based dashboards for Customer, Vendor, and Admin. Integrated Firebase Authentication, Stripe payment gateway, and interactive revenue analytics with Recharts for data visualization.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Stripe", "Recharts"],
      live: "https://ticketbari-client.web.app/",
      github: "https://github.com/farial-robama/TicketBari-Client",
      featured: true
    },
    {
      image: "https://i.ibb.co.com/XxPvGMDS/Fin-Ease.png",
      title: "FinEase",
      description: "Personal finance management application with comprehensive income and expense tracking. Features financial analytics with Chart.js visualizations, secure Firebase Authentication, and RESTful API integration for efficient transaction management.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Chart.js"],
      live: "https://finease-client.web.app/",
      github: "https://github.com/farial-robama/FinEase-Personal-Finance-Management-App-Client",
      featured: true
    },
    {
      image: "https://i.ibb.co.com/Qj6VHjNR/model-image.png",
      title: "Cyberbullying Detection AI",
      description: "Undergraduate thesis project using transfer learning and NLP for cyberbullying detection. Implemented and compared 8 models including LSTM, BiLSTM, BERT, DistilBERT, RoBERTa, ALBERT, GPT-2, and XLNet. Evaluated using accuracy, precision, recall, and F1-score metrics.",
      tech: ["Python", "TensorFlow", "PyTorch", "BERT", "Transformers", "NLP", "Jupyter", "Scikit-learn"],
      live: "",
      github: "https://github.com/farial-robama/Transfer-Learning-Approaches-for-Cyberbullying-Detection",
      featured: true
    }
  ]

  return (
    <section id="projects" className="px-6 py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Showcasing real-world applications built with modern web technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              image={project.image}
              title={project.title}
              description={project.description}
              tech={project.tech}
              live={project.live}
              github={project.github}
              featured={project.featured}
            />
          ))}
        </div>

        {/* View More Section */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-slate-800/30 to-slate-900/30 border-slate-700/30 p-6">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Github className="w-5 h-5 text-slate-400" />
              <h3 className="text-lg font-semibold text-slate-200">Want to see more?</h3>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Check out my GitHub profile for more projects and code samples
            </p>
            <a 
              href="https://github.com/farial-robama" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700 border border-slate-600 text-slate-200 rounded-lg font-semibold hover:bg-slate-600 hover:scale-105 transition-all duration-200"
            >
              <Github className="w-5 h-5" />
              Visit GitHub Profile
            </a>
          </Card>
        </div>
      </div>
    </section>
  )
}