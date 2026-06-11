import React, { useState } from 'react';
import './index.css';

const API_BASE = 'http://localhost:8080';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDesc, setJobDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      if (resumeFile) {
        formData.append('resume_file', resumeFile);
      }
      formData.append('job_desc', jobDesc);

      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze resume');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <div className="page-content">
            <section className="hero-section">
              <h1 className="hero-title">
                Turbocharge Your Job Hunt
              </h1>
              <p className="hero-subtitle">
                AI-powered resume analyzer that helps you pass ATS filters and land more interviews
              </p>
              <button
                className="cta-button"
                onClick={() => setCurrentPage('dashboard')}
              >
                Get Started for Free
              </button>
            </section>

            <section id="features" className="features-section">
              <h2 className="section-title">All the Tools You Need</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">📊</div>
                  <h3 className="feature-title">ATS Score Check</h3>
                  <p className="feature-desc">
                    Analyze your resume against job descriptions and get a detailed score
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📄</div>
                  <h3 className="feature-title">Cover Letter Generator</h3>
                  <p className="feature-desc">
                    Generate personalized, professional cover letters in seconds
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📈</div>
                  <h3 className="feature-title">Resume History</h3>
                  <p className="feature-desc">
                    Track your resume improvements over time
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🔗</div>
                  <h3 className="feature-title">LinkedIn Analyzer</h3>
                  <p className="feature-desc">
                    Optimize your LinkedIn profile for recruiters
                  </p>
                </div>
              </div>
            </section>
          </div>
        );
      case 'dashboard':
        return (
          <div className="page-content">
            <div className="dashboard-header">
              <h2 style={{ margin: 0, color: '#fff' }}>Analyze Your Resume</h2>
            </div>
            <form onSubmit={handleAnalyze}>
              <div className="form-card">
                <label className="form-label">📄 Resume File (PDF/Image)</label>
                <div
                  className={`upload-area ${resumeFile ? 'has-file' : ''}`}
                  onClick={() => document.getElementById('resume-input')?.click()}
                >
                  <input
                    id="resume-input"
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    style={{ display: 'none' }}
                    onChange={(e) => e.target.files?.[0] && setResumeFile(e.target.files[0])}
                  />
                  {resumeFile ? (
                    <div>
                      <div className="upload-icon">📄</div>
                      <div className="upload-text">{resumeFile.name}</div>
                      <div className="upload-hint">
                        {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="upload-icon">📤</div>
                      <div className="upload-text">Click to upload your resume</div>
                      <div className="upload-hint">Supports PDF, PNG, JPG</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-card">
                <label className="form-label">💼 Job Description</label>
                <textarea
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  rows={6}
                  placeholder="Paste the job description here..."
                  className="job-desc-textarea"
                />
              </div>

              <div className="button-group">
                <button
                  type="submit"
                  disabled={loading || (!resumeFile && !jobDesc)}
                  className="analyze-btn"
                >
                  {loading ? 'Analyzing...' : 'Analyze Resume'}
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('landing')}
                  className="secondary-btn"
                >
                  Cancel
                </button>
              </div>
            </form>

            {error && (
              <div className="error-box">
                <div className="error-icon">⚠️</div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fca5a5' }}>Error</div>
                  <div style={{ opacity: 0.8 }}>{error}</div>
                </div>
              </div>
            )}

            {result && (
              <div className="results-section">
                <h3 className="results-title">Analysis Results</h3>
                <div className="scores-grid">
                  <div className="score-card">
                    <div className="score-label">Resume Score</div>
                    <div className={`score-value ${result.resume_score >= 90 ? 'text-green-400' : result.resume_score >= 70 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {result.resume_score}
                    </div>
                  </div>
                  <div className="score-card">
                    <div className="score-label">Match Score</div>
                    <div className={`score-value ${result.match_score >= 90 ? 'text-green-400' : result.match_score >= 70 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {result.match_score}
                    </div>
                  </div>
                </div>

                {result.skills?.length > 0 && (
                  <div className="skills-section">
                    <h4 className="skills-title">
                      <span>✅</span>
                      <span>Detected Skills</span>
                    </h4>
                    <div className="skills-grid">
                      {result.skills.map((skill: string, i: number) => (
                        <span key={i} className="skill-tag green">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {result.missing?.length > 0 && (
                  <div className="skills-section">
                    <h4 className="skills-title">
                      <span>⚠️</span>
                      <span>Missing Skills</span>
                    </h4>
                    <div className="skills-grid">
                      {result.missing.map((skill: string, i: number) => (
                        <span key={i} className="skill-tag yellow">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      case 'history':
      case 'login':
      case 'compare':
      case 'features':
        return (
          <div className="page-content coming-soon-container">
            <div className="coming-soon-content">
              <div className="coming-soon-icon">🚧</div>
              <h2 className="coming-soon-title">Coming Soon!</h2>
              <p className="coming-soon-desc">
                This feature is currently under development and will be available soon!
              </p>
              <button
                className="cta-button"
                onClick={() => setCurrentPage('landing')}
              >
                Back to Home
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <header className="nav-header">
        <div className="nav-content">
          <div className="nav-logo" onClick={() => setCurrentPage('landing')}>
            🚀 AI Resume Analyzer
          </div>
          <nav className="nav-links">
            <button className="nav-link" onClick={() => setCurrentPage('landing')}>Home</button>
            <button className="nav-link" onClick={() => setCurrentPage('features')}>Features</button>
            <button className="nav-link" onClick={() => setCurrentPage('login')}>Login</button>
            <button className="nav-link primary" onClick={() => setCurrentPage('dashboard')}>
              Dashboard
            </button>
          </nav>
        </div>
      </header>

      {renderPage()}
    </div>
  );
}

export default App;
