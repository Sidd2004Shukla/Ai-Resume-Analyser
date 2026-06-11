export interface LinkedInProfile {
  name?: string;
  headline?: string;
  title?: string;
  company?: string;
  location?: string;
}

export interface AnalysisResult {
  resume_score: number;
  match_score: number;
  missing: string[];
  skills: string[];
  linkedin_suggestions: string[];
  linkedin_profile?: LinkedInProfile;
  linkedin_skills?: string[];
  linkedin_error?: string;
}

export interface AnalysisPayload {
  resume_file?: File;
  job_desc: string;
  linkedin_url?: string;
}
