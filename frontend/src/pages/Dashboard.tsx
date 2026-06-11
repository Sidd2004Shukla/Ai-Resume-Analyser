import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Briefcase, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { analyzeResume } from '../services/api'

const Dashboard = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [jobDesc, setJobDesc] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [result, setResult] = useState<any | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await analyzeResume(resumeFile, jobDesc, linkedinUrl)
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Resume Analyzer</h1>
          <p className="text-white/60">Upload your resume and job description to get ATS insights</p>
        </div>

        <div className="grid gap-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <Upload className="text-blue-400" />
              <h3 className="font-semibold">Upload Resume</h3>
            </div>
            <div
              onClick={() => document.getElementById('resume-input')?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                resumeFile ? 'border-blue-500/50 bg-blue-500/10' : 'border-white/10 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              <input
                id="resume-input"
                type="file"
                className="hidden"
                accept=".pdf"
                onChange={(e) => e.target.files && setResumeFile(e.target.files[0])}
              />
              {resumeFile ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={24} className="text-blue-400" />
                  <span className="font-medium">{resumeFile.name}</span>
                </div>
              ) : (
                <div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Upload size={24} />
                  </div>
                  <p className="font-medium">Click to upload your resume (PDF)</p>
                </div>
              )}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="text-green-400" />
              <h3 className="font-semibold">Job Description</h3>
            </div>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              className="w-full h-40 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-green-500/50 resize-none"
              placeholder="Paste the job description here..."
            />
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="text-purple-400" />
              <h3 className="font-semibold">LinkedIn URL (Optional)</h3>
            </div>
            <input
              type="text"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50"
              placeholder="https://www.linkedin.com/in/your-profile"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || (!resumeFile && !jobDesc)}
            className="w-full py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Resume'
            )}
          </button>

          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3">
              <AlertCircle className="text-red-400" />
              <p className="text-red-300">{error}</p>
            </div>
          )}

          {result && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-center">
                  <p className="text-sm text-white/60 uppercase tracking-wider mb-2">Resume Score</p>
                  <p className="text-5xl font-bold text-blue-400">{result.resume_score}</p>
                </div>
                <div className="p-6 rounded-2xl bg-green-500/10 border border-green-500/30 text-center">
                  <p className="text-sm text-white/60 uppercase tracking-wider mb-2">Match Score</p>
                  <p className="text-5xl font-bold text-green-400">{result.match_score}</p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle className="text-green-400" />
                  Detected Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {result.missing.length > 0 && (
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <AlertCircle className="text-yellow-400" />
                    Missing Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {result.missing.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {result.linkedin_suggestions.length > 0 && (
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <CheckCircle className="text-purple-400" />
                    LinkedIn Suggestions
                  </h3>
                  <ul className="space-y-2">
                    {result.linkedin_suggestions.map((suggestion, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-purple-400 mt-1">•</span>
                        <p className="text-white/80">{suggestion}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
