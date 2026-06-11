import axios from 'axios';

const API_BASE_URL = '/api';

export const analyzeResume = async (
  resumeFile: File | null,
  jobDesc: string,
  linkedinUrl: string
): Promise<any> => {
  const formData = new FormData();
  if (resumeFile) {
    formData.append('resume_file', resumeFile);
  }
  formData.append('job_desc', jobDesc);
  if (linkedinUrl) {
    formData.append('linkedin_url', linkedinUrl);
  }

  const response = await axios.post(`${API_BASE_URL}/analyze`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};
