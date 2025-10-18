import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Applicationform.css';

const ApplicationForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { companyName, jobName } = location.state || {};

  const [form, setForm] = useState({
    name: '',
    email: '',
    resume: '',
    mark10: '',
    mark12: '',
    collegeCgpa: '',
    certifications: '',
    achievements: '',
    github: '',
    linkedin: '',
    projects: '',
    experience: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application submitted for ${jobName || 'Job'} at ${companyName || 'Company'}`);
    navigate('/search');
  };

  return (
    <div className="application-form-page">
      <div className="application-form-container">
        <h2>Apply for {jobName || 'Job'} at {companyName || 'Company'}</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>

          <label>
            Email:
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>

          <label>
            GitHub Profile Link:
            <input name="github" type="url" value={form.github} onChange={handleChange} placeholder="https://github.com/username" />
          </label>

          <label>
            LinkedIn Profile Link:
            <input name="linkedin" type="url" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />
          </label>

          <label>
            10th Mark (%/CGPA):
            <input name="mark10" value={form.mark10} onChange={handleChange} required />
          </label>

          <label>
            12th Mark (%/CGPA):
            <input name="mark12" value={form.mark12} onChange={handleChange} required />
          </label>

          <label>
            College CGPA:
            <input name="collegeCgpa" value={form.collegeCgpa} onChange={handleChange} required />
          </label>

          <label>
            No. of Projects Done:
            <input name="projects" type="number" min="0" value={form.projects} onChange={handleChange} />
          </label>

          <label>
            Years of Experience:
            <input name="experience" type="number" min="0" step="0.5" value={form.experience} onChange={handleChange} />
          </label>

          <label>
            Resume (URL or description):
            <input name="resume" value={form.resume} onChange={handleChange} required />
          </label>

          <label>
            Certifications Done:
            <textarea name="certifications" value={form.certifications} onChange={handleChange} placeholder="List any relevant certifications"></textarea>
          </label>

          <label>
            Achievements:
            <textarea name="achievements" value={form.achievements} onChange={handleChange} placeholder="List notable achievements"></textarea>
          </label>

          <button type="submit">Submit Application</button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
