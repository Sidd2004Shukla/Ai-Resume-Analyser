import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Search, AlertCircle, ScanText, Lightbulb } from 'lucide-react'

const features = [
  {
    title: "ATS Score Analysis",
    description: "Get an instant score on how well your resume matches standard Applicant Tracking Systems.",
    icon: BarChart3,
    color: "blue"
  },
  {
    title: "Skill Detection",
    description: "Our engine automatically extracts technical and soft skills from your resume content.",
    icon: Search,
    color: "purple"
  },
  {
    title: "Missing Skills Analysis",
    description: "Identify exactly which keywords are missing from your resume compared to the job description.",
    icon: AlertCircle,
    color: "red"
  },
  {
    title: "OCR Resume Parsing",
    description: "Support for scanned resumes and images using high-accuracy Optical Character Recognition.",
    icon: ScanText,
    color: "green"
  },
  {
    title: "Resume Recommendations",
    description: "Actionable suggestions to improve your resume structure, keywords, and overall impact.",
    icon: Lightbulb,
    color: "yellow"
  }
]

const Features: React.FC = () => {
  return (
    <div className="py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="glass-card p-8 group hover:bg-white/[0.05] transition-all cursor-default"
        >
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <feature.icon size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
          <p className="text-muted-foreground leading-relaxed">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  )
}

export default Features
