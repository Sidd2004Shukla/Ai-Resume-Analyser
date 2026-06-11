import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Landing: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      <section className="py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            AI-Powered Resume Optimization
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Optimize Your Resume for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">ATS Success</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/60 mb-10 max-w-3xl mx-auto"
          >
            Analyze resumes, identify missing skills, and improve ATS compatibility instantly with our advanced AI-driven analyzer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <button
              onClick={() => navigate('/register')}
              className="group px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-all shadow-lg shadow-white/10"
            >
              Get Started Free
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </button>
            <button onClick={() => navigate('/features')} className="px-8 py-4 bg-transparent border border-white/10 text-white font-semibold rounded-full hover:bg-white/5 transition-all">
              View Features
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-white/60"
          >
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-400" /> Real-time Scoring</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-400" /> Skill Gap Analysis</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-400" /> AI Cover Letters</div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Landing
