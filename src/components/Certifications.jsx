import React, { useState } from 'react'
import { Award, ExternalLink, CheckCircle, Calendar, Building2, FileText, Eye } from 'lucide-react'

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl ${className}`}>
      {children}
    </div>
  )
}

function CertificationCard({ cert, onViewCredential }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className="group relative overflow-hidden hover:border-slate-600/50 transition-all duration-300 p-6 h-full flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Decorative gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-10 rounded-bl-full blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
      
      <div className="relative flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
            {cert.icon}
          </div>
          
          {cert.verified && (
            <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 rounded-full px-3 py-1.5">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-xs text-green-400 font-semibold">Verified</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-100 mb-3 leading-tight group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
          {cert.title}
        </h3>

        {/* Organization */}
        <div className="flex items-start gap-2 text-slate-300 mb-3">
          <Building2 className="w-4 h-4 mt-1 flex-shrink-0 text-purple-400" />
          <div>
            <p className="font-semibold text-slate-200 text-sm">{cert.organization}</p>
            <p className="text-xs text-slate-400">{cert.issuer}</p>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
          <Calendar className="w-4 h-4 text-purple-400" />
          <span>{cert.date}</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {cert.skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-slate-700/40 border border-slate-600/40 rounded-lg text-xs text-slate-300 font-medium hover:bg-slate-700/60 hover:border-slate-600/60 transition-all duration-200"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Credential Info */}
        <div className="mt-auto pt-4 border-t border-slate-700/30">
          {cert.credentialId && (
            <div className="text-xs text-slate-500 font-mono mb-3">
              ID: {cert.credentialId}
            </div>
          )}
          
          <button
            onClick={() => onViewCredential(cert)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 hover:scale-105 transition-all duration-200 shadow-lg shadow-purple-500/20"
          >
            <Eye className="w-4 h-4" />
            <span>View Credential</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </Card>
  )
}

function CredentialModal({ cert, onClose }) {
  if (!cert) return null

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-slate-800 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`relative p-6 bg-gradient-to-br ${cert.color} bg-opacity-10 border-b border-slate-700`}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center text-3xl shadow-lg`}>
                {cert.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-100 mb-1">{cert.title}</h3>
                {cert.verified && (
                  <div className="flex items-center gap-1.5 text-green-400 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span className="font-semibold">Verified Credential</span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-200 transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Organization Details */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Issuing Organization</h4>
            <div className="flex items-start gap-3 bg-slate-900/50 border border-slate-700/50 rounded-lg p-4">
              <Building2 className="w-5 h-5 text-purple-400 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-200">{cert.organization}</p>
                <p className="text-sm text-slate-400">{cert.issuer}</p>
              </div>
            </div>
          </div>

          {/* Issue Date */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Issue Date</h4>
            <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-700/50 rounded-lg p-4">
              <Calendar className="w-5 h-5 text-purple-400" />
              <span className="text-slate-200">{cert.date}</span>
            </div>
          </div>

          {/* Skills Acquired */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Skills & Competencies</h4>
            <div className="flex flex-wrap gap-2">
              {cert.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-slate-700/40 border border-slate-600/40 rounded-lg text-sm text-slate-300 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Credential ID */}
          {cert.credentialId && (
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Credential ID</h4>
              <div className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4">
                <code className="text-sm text-purple-400 font-mono">{cert.credentialId}</code>
              </div>
            </div>
          )}

          {/* View Online Button */}
          {cert.credentialUrl ? (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 hover:scale-105 transition-all duration-200 shadow-lg"
            >
              <ExternalLink className="w-5 h-5" />
              <span>View Original Credential Online</span>
            </a>
          ) : (
            <div className="text-center py-3 bg-slate-900/50 border border-slate-700/50 rounded-lg">
              <p className="text-slate-400 text-sm italic">Official document verified by issuing organization</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null)

  const certifications = [
    {
      id: 1,
      title: "Front-End Development (React/NodeJS/VueJS/Angular JS)",
      organization: "Institute of Information and Communication Technology (IICT), CUET",
      issuer: "EDGE Project, Bangladesh Computer Council",
      date: "Jan 2025",
      icon: "⚛️",
      color: "from-purple-500 to-pink-500",
      verified: true,
      skills: ["React", "NodeJS", "VueJS", "Angular JS", "Front-End Development"],
      credentialUrl: "https://www.bcc.gov.bd/",
      credentialId: "EDGE-DSTS-119-7050-00008"
    },
    {
      id: 2,
      title: "Mastering Data Analysis in Excel",
      organization: "Duke University",
      issuer: "Coursera",
      date: "June 2025",
      icon: "📊",
      color: "from-blue-500 to-cyan-500",
      verified: true,
      skills: ["Excel", "Data Analysis", "Quantitative Modeling"],
      credentialUrl: "https://coursera.org/verify/EB1DK0539W67",
      credentialId: "EB1DK0539W67"
    },
    {
      id: 3,
      title: "Introduction to Web Development with HTML, CSS, JavaScript",
      organization: "IBM",
      issuer: "Coursera",
      date: "June 2025",
      icon: "💻",
      color: "from-green-500 to-emerald-500",
      verified: true,
      skills: ["HTML", "CSS", "JavaScript", "Web Development"],
      credentialUrl: "https://coursera.org/verify/1J4SADHNLT6Q",
      credentialId: "1J4SADHNLT6Q"
    },
    {
      id: 4,
      title: "Project Management Associate Internship",
      organization: "Saint Louis University",
      issuer: "Excelerate",
      date: "May 2025",
      icon: "📋",
      color: "from-indigo-500 to-blue-600",
      verified: true,
      skills: ["Project Management", "Leadership", "Operations"],
      credentialUrl: "",
      credentialId: "Verified by SLU/Excelerate"
    },
    {
      id: 5,
      title: "Introduction to Software Product Management",
      organization: "University of Alberta",
      issuer: "Coursera",
      date: "May 2025",
      icon: "📱",
      color: "from-orange-500 to-red-500",
      verified: true,
      skills: ["Product Management", "Software Lifecycle", "Agile"],
      credentialUrl: "https://coursera.org/verify/8IQUS56HFURW",
      credentialId: "8IQUS56HFURW"
    },
    {
      id: 6,
      title: "Training in Digital Marketing & HR (Team Leader)",
      organization: "GAO Tek Inc.",
      issuer: "GAO Group",
      date: "June 2025",
      icon: "🚀",
      color: "from-yellow-500 to-orange-500",
      verified: true,
      skills: ["Digital Marketing", "Human Resources", "Team Leadership"],
      credentialUrl: "https://gaotek.com",
      credentialId: "GAO-ROBAMA-FAR-20250115-DAI"
    }
  ]

  const handleViewCredential = (cert) => {
    setSelectedCert(cert)
  }

  const handleCloseModal = () => {
    setSelectedCert(null)
  }

  return (
    <section id="certifications" className="px-6 py-20 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Certifications & Credentials
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Professional certifications and verified credentials from leading global institutions
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              style={{
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${index * 100}ms`,
                opacity: 0
              }}
            >
              <CertificationCard cert={cert} onViewCredential={handleViewCredential} />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center hover:border-purple-500/50 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              {certifications.length}
            </div>
            <div className="text-slate-400 text-sm">Total Credentials</div>
          </Card>

          <Card className="p-6 text-center hover:border-blue-500/50 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              100%
            </div>
            <div className="text-slate-400 text-sm">Verified Accuracy</div>
          </Card>

          <Card className="p-6 text-center hover:border-green-500/50 transition-all duration-300">
            <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              {new Set(certifications.flatMap(c => c.skills)).size}
            </div>
            <div className="text-slate-400 text-sm">Specialized Skills</div>
          </Card>
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <CredentialModal cert={selectedCert} onClose={handleCloseModal} />
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </section>
  )
}