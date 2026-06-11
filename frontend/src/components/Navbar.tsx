import React from 'react'
import { motion } from 'framer-motion'
import { Layout } from 'lucide-react'

interface NavbarProps {
  onAnalyzeClick: () => void
}

const Navbar: React.FC<NavbarProps> = ({ onAnalyzeClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center">
            <Layout size={18} />
          </div>
          <span>ATS<span className="text-muted-foreground">Master</span></span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Features</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Pricing</a>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAnalyzeClick}
            className="px-4 py-2 bg-white text-black text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
          >
            Analyze Resume
          </motion.button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
