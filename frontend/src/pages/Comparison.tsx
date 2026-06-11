import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, ArrowUp, ArrowDown } from 'lucide-react'

const Comparison = () => {
  const [file1, setFile1] = useState<File | null>(null)
  const [file2, setFile2] = useState<File | null>(null)
  const [comparing, setComparing] = useState(false)

  // Mock comparison data
  const mockResult = {
    before: { score: 65, skills: ['Python', 'SQL'] },
    after: { score: 82, skills: ['Python', 'SQL', 'Docker', 'AWS'] },
    added: ['Docker', 'AWS'],
    removed: []
  }

  const handleCompare = async () => {
    setComparing(true)
    setTimeout(() => setComparing(false), 1500)
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold mb-2">Resume Comparison</h1>
        <p className="text-white/60 mb-8">Compare two versions of your resume side by side</p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Upload 1 */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-4 text-white/60">Version 1 (Before)</h3>
            <div
              onClick={() => document.getElementById('file1')?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                file1 ? 'border-blue-500/50 bg-blue-500/10' : 'border-white/10 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              <input id="file1" type="file" className="hidden" accept=".pdf" onChange={(e) => e.target.files && setFile1(e.target.files[0])} />
              {file1 ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={24} className="text-blue-400" />
                  <span className="font-medium">{file1.name}</span>
                </div>
              ) : (
                <div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Upload size={24} />
                  </div>
                  <p className="font-medium">Upload first version</p>
                </div>
              )}
            </div>
          </div>

          {/* Upload 2 */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-4 text-white/60">Version 2 (After)</h3>
            <div
              onClick={() => document.getElementById('file2')?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                file2 ? 'border-green-500/50 bg-green-500/10' : 'border-white/10 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              <input id="file2" type="file" className="hidden" accept=".pdf" onChange={(e) => e.target.files && setFile2(e.target.files[0])} />
              {file2 ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={24} className="text-green-400" />
                  <span className="font-medium">{file2.name}</span>
                </div>
              ) : (
                <div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Upload size={24} />
                  </div>
                  <p className="font-medium">Upload second version</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleCompare}
          disabled={!file1 || !file2 || comparing}
          className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all mb-8"
        >
          {comparing ? 'Comparing...' : 'Compare Resumes'}
        </button>

        {/* Mock Results */}
        {(file1 && file2) && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/30 text-center">
                <p className="text-sm text-white/60 uppercase tracking-wider mb-2">Before</p>
                <p className="text-5xl font-bold text-red-400">{mockResult.before.score}</p>
              </div>
              <div className="p-6 rounded-2xl bg-green-500/10 border border-green-500/30 text-center">
                <p className="text-sm text-white/60 uppercase tracking-wider mb-2">After</p>
                <p className="text-5xl font-bold text-green-400">{mockResult.after.score}</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <p className="text-sm text-white/60 uppercase tracking-wider mb-2">Improvement</p>
              <p className="text-4xl font-bold text-green-400">+{mockResult.after.score - mockResult.before.score}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ArrowUp size={16} className="text-green-400" />
                  Added Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mockResult.added.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ArrowDown size={16} className="text-red-400" />
                  Removed Skills
                </h3>
                <p className="text-white/40 text-sm italic">No skills removed</p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

export default Comparison
