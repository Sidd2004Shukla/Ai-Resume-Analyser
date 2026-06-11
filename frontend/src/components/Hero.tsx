import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

interface HeroProps {
  onStartClick: () => void
}

const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  return (
    <div className="py-20 md:py-32 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-neutral-400 mb-8"
      >
        <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
        Now powered by Gemini-3-Flash
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl leading-[1.1]"
      >
        Optimize Your Resume for <span className="gradient-text">ATS Success</span>
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
      >
        Analyze resumes, identify missing skills, and improve ATS compatibility instantly with our advanced AI-driven analyzer.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        <button
          onClick={onStartClick}
          className="group px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-neutral-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          Analyze Resume
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
        </button>
        <button className="px-8 py-4 bg-transparent border border-white/10 text-white font-semibold rounded-full hover:bg-white/5 transition-all">
          View Demo
        </button>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground"
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 size={16} className="text-white" />
          <span>Real-time Scoring</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={16} className="text-white" />
          <span>Skill Gap Analysis</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={16} className="text-white" />
          <span>OCR Support</span>
        </div>
      </motion.div>
    </div>
  )
}

export default Hero
