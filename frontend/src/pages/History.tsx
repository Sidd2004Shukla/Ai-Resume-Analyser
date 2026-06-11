import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { History as HistoryIcon, BarChart3 } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '../contexts/AuthContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface HistoryItem {
  id: number
  ats_score: number
  created_at: string
  job_description: string
  detected_skills: string[]
  missing_skills: string[]
}

const History: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const { token } = useAuth()

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('/api/history', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setHistory(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchHistory()
  }, [token])

  const chartData = history
    .slice()
    .reverse()
    .map((item) => ({
      date: new Date(item.created_at).toLocaleDateString(),
      score: item.ats_score
    }))

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <HistoryIcon size={22} className="text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Resume History</h1>
            <p className="text-white/60 text-sm">Track your improvements over time</p>
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center text-white/60">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="p-12 rounded-2xl bg-white/5 border border-white/10 text-center">
            <BarChart3 size={48} className="mx-auto text-white/40 mb-4" />
            <h3 className="text-lg font-medium mb-2">No History Yet</h3>
            <p className="text-white/60">Start analyzing your resumes to build history</p>
          </div>
        ) : (
          <>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
              <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-6">Score Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid stroke="#262626" vertical={false} />
                    <XAxis dataKey="date" stroke="#a3a3a3" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis domain={[0, 100]} stroke="#a3a3a3" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #262626', borderRadius: '8px' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-4">
              {history.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-2">
                        <span className={`text-2xl font-bold ${
                          item.ats_score >= 90 ? 'text-green-400' : item.ats_score >= 70 ? 'text-yellow-400' : 'text-red-400'
                        }`}>{item.ats_score}</span>
                        <span className="text-white/60 text-sm">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.detected_skills.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-white/10 rounded-full text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}

export default History
