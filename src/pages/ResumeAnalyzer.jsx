// ResumeAnalyzer Page - Analyze resume and get ATS score
import React, { useState } from 'react';
import { resumeAPI } from '../services/api';
import ResumeFeedback from '../components/ResumeFeedback';
import './ResumeAnalyzer.css';

const ResumeAnalyzer = ({ user }) => {
  const [file, setFile] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (!allowedTypes.includes(selectedFile.type)) {
        setError('Please upload a PDF, DOC, DOCX, or TXT file');
        return;
      }
      
      // Validate file size (5MB)
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }

      setFile(selectedFile);
      setError('');
      setReport(null);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a resume file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await resumeAPI.analyzeResume(file);
      setReport(response.report);
      setFile(null);
      // Reset file input
      e.target.reset();
    } catch (err) {
      setError(err.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-analyzer-page">
      <div className="container">
        <div className="resume-analyzer-header">
          <h1>Resume Analyzer</h1>
          <p>Upload your resume and get instant ATS score and feedback</p>
        </div>

        <div className="resume-analyzer-form-card card">
          <h2>Upload Your Resume</h2>
          
          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit} className="resume-analyzer-form">
            <div className="form-group">
              <label htmlFor="resume" className="file-label">
                <span className="file-label-text">
                  {file ? file.name : 'Choose a file (PDF, DOC, DOCX, TXT)'}
                </span>
                <input
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileChange}
                  className="file-input"
                  required
                />
              </label>
              <p className="file-hint">Maximum file size: 5MB</p>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !file}
            >
              {loading ? 'Analyzing Resume...' : 'Analyze Resume'}
            </button>
          </form>
        </div>

        {report && <ResumeFeedback report={report} />}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;

