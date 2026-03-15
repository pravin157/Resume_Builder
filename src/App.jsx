import { useState } from 'react';
import './App.css'; // Will be minimal or empty, we rely on index.css

function App() {
  const [personal, setPersonal] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '',
    address: '',
    linkedin: ''
  });

  const [experience, setExperience] = useState([
    { id: 1, title: 'Software Engineer', company: 'Tech Inc', startDate: 'Jan 2020', endDate: 'Present', desc: 'Developed web applications.' }
  ]);

  const [education, setEducation] = useState([
    { id: 1, degree: 'B.S. Computer Science', university: 'State University', year: '2019' }
  ]);

  const [skills, setSkills] = useState('React, JavaScript, CSS, HTML, Node.js');

  const addExperience = () => {
    setExperience([...experience, { id: Date.now(), title: '', company: '', startDate: '', endDate: '', desc: '' }]);
  };

  const removeExperience = (id) => {
    setExperience(experience.filter(exp => exp.id !== id));
  };

  const handleExperienceChange = (id, field, value) => {
    setExperience(experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp));
  };

  const addEducation = () => {
    setEducation([...education, { id: Date.now(), degree: '', university: '', year: '' }]);
  };

  const removeEducation = (id) => {
    setEducation(education.filter(edu => edu.id !== id));
  };

  const handleEducationChange = (id, field, value) => {
    setEducation(education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu));
  };

  // Generate LaTeX string
  const generateLatex = () => {
    // Escaping simple latex chars (for realism, though basic)
    const esc = (str) => String(str).replace(/[&%$#_{}~^\\]/g, '\\$&');

    let latex = `\\documentclass[a4paper,10pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{geometry}
\\geometry{a4paper, margin=1in}
\\usepackage{hyperref}
\\usepackage{titlesec}
\\usepackage{enumitem}

\\titleformat{\\section}{\\large\\bfseries\\uppercase}{}{0em}{}[\\titlerule]
\\titlespacing*{\\section}{0pt}{1.5ex plus 1ex minus .2ex}{1ex plus .2ex}

\\begin{document}

\\begin{center}
    {\\huge \\textbf{${esc(personal.name)}}} \\\\[0.5ex]
    ${personal.email ? `\\href{mailto:${esc(personal.email)}}{${esc(personal.email)}}` : ''} 
    ${personal.phone ? `| ${esc(personal.phone)}` : ''} 
    ${personal.address ? `| ${esc(personal.address)}` : ''} 
    ${personal.linkedin ? `| \\href{${esc(personal.linkedin)}}{LinkedIn}` : ''}
\\end{center}

`;

    if (experience.length > 0) {
      latex += `\\section*{Experience}\n`;
      experience.forEach(exp => {
        latex += `\\noindent
\\textbf{${esc(exp.title)}} \\hfill ${esc(exp.startDate)} -- ${esc(exp.endDate)} \\\\
\\textit{${esc(exp.company)}} \\\\
${esc(exp.desc)}

\\vspace{1ex}
`;
      });
    }

    if (education.length > 0) {
      latex += `\\section*{Education}\n`;
      education.forEach(edu => {
        latex += `\\noindent
\\textbf{${esc(edu.degree)}} \\hfill ${esc(edu.year)} \\\\
\\textit{${esc(edu.university)}}

\\vspace{1ex}
`;
      });
    }

    if (skills) {
      latex += `\\section*{Skills}\n`;
      latex += `\\noindent ${esc(skills)}\n`;
    }

    latex += `\\end{document}`;
    return latex;
  };

  const handleDownloadLatex = () => {
    const texContent = generateLatex();
    const blob = new Blob([texContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${personal.name.replace(/\\s+/g, '_')}_Resume.tex`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-container fade-in">
      <header className="header">
        <h1>LaTeX Resume Builder</h1>
        <p>Craft a professional CV and export directly to .tex format.</p>
      </header>

      <main className="main-content">
        {/* LEFT PANE: FORM */}
        <section className="card form-pane">
          <h2 className="card-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            Edit Information
          </h2>

          <div className="section-header">
            <h3>Personal Details</h3>
          </div>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={personal.name} onChange={e => setPersonal({ ...personal, name: e.target.value })} placeholder="John Doe" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={personal.email} onChange={e => setPersonal({ ...personal, email: e.target.value })} placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" value={personal.phone} onChange={e => setPersonal({ ...personal, phone: e.target.value })} placeholder="+1 234 567 890" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Address</label>
              <input type="text" value={personal.address} onChange={e => setPersonal({ ...personal, address: e.target.value })} placeholder="City, Country" />
            </div>
            <div className="form-group">
              <label>LinkedIn</label>
              <input type="url" value={personal.linkedin} onChange={e => setPersonal({ ...personal, linkedin: e.target.value })} placeholder="https://linkedin.com/..." />
            </div>
          </div>

          <div className="section-header">
            <h3>Experience</h3>
            <button className="btn btn-secondary" onClick={addExperience}>+ Add</button>
          </div>
          {experience.map(exp => (
            <div key={exp.id} className="item-card fade-in">
              <button className="btn btn-danger item-actions" onClick={() => removeExperience(exp.id)}>Remove</button>
              <div className="form-row">
                <div className="form-group">
                  <label>Job Title</label>
                  <input type="text" value={exp.title} onChange={e => handleExperienceChange(exp.id, 'title', e.target.value)} placeholder="Software Engineer" />
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input type="text" value={exp.company} onChange={e => handleExperienceChange(exp.id, 'company', e.target.value)} placeholder="Google" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Start Date</label>
                  <input type="text" value={exp.startDate} onChange={e => handleExperienceChange(exp.id, 'startDate', e.target.value)} placeholder="Jan 2020" />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="text" value={exp.endDate} onChange={e => handleExperienceChange(exp.id, 'endDate', e.target.value)} placeholder="Present" />
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="2" value={exp.desc} onChange={e => handleExperienceChange(exp.id, 'desc', e.target.value)} placeholder="Developed core features..."></textarea>
              </div>
            </div>
          ))}

          <div className="section-header">
            <h3>Education</h3>
            <button className="btn btn-secondary" onClick={addEducation}>+ Add</button>
          </div>
          {education.map(edu => (
            <div key={edu.id} className="item-card fade-in">
              <button className="btn btn-danger item-actions" onClick={() => removeEducation(edu.id)}>Remove</button>
              <div className="form-row">
                <div className="form-group">
                  <label>Degree</label>
                  <input type="text" value={edu.degree} onChange={e => handleEducationChange(edu.id, 'degree', e.target.value)} placeholder="B.S. Computer Science" />
                </div>
                <div className="form-group">
                  <label>Graduation Year</label>
                  <input type="text" value={edu.year} onChange={e => handleEducationChange(edu.id, 'year', e.target.value)} placeholder="2022" />
                </div>
              </div>
              <div className="form-group">
                <label>University / School</label>
                <input type="text" value={edu.university} onChange={e => handleEducationChange(edu.id, 'university', e.target.value)} placeholder="Stanford University" />
              </div>
            </div>
          ))}

          <div className="section-header">
            <h3>Skills</h3>
          </div>
          <div className="form-group">
            <label>Comma-separated list</label>
            <textarea rows="3" value={skills} onChange={e => setSkills(e.target.value)} placeholder="React, Node.js, LaTeX..."></textarea>
          </div>

        </section>

        {/* RIGHT PANE: LIVE PREVIEW & DOWNLOAD */}
        <section className="preview-pane">
          <div className="card">
            <h2 className="card-title">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              Live Abstract View
            </h2>
            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>A simplified preview of your LaTeX document structure.</p>

            <div className="document-container">
              <div className="document fade-in">
                <header className="doc-header">
                  <h1 className="doc-name">{personal.name || 'Your Name'}</h1>
                  <div className="doc-contact">
                    {personal.email && <span>{personal.email}</span>}
                    {personal.phone && <span> | {personal.phone}</span>}
                    {personal.address && <span> | {personal.address}</span>}
                  </div>
                </header>

                {experience.length > 0 && (
                  <div className="doc-section">
                    <div className="doc-section-title">Experience</div>
                    {experience.map(exp => (
                      <div key={exp.id} className="doc-item">
                        <div className="doc-item-header">
                          <span className="doc-item-title">{exp.title}</span>
                          <span className="doc-item-date">{exp.startDate} {exp.endDate && `- ${exp.endDate}`}</span>
                        </div>
                        <div className="doc-item-subtitle">{exp.company}</div>
                        <div className="doc-item-desc">{exp.desc}</div>
                      </div>
                    ))}
                  </div>
                )}

                {education.length > 0 && (
                  <div className="doc-section">
                    <div className="doc-section-title">Education</div>
                    {education.map(edu => (
                      <div key={edu.id} className="doc-item">
                        <div className="doc-item-header">
                          <span className="doc-item-title">{edu.degree}</span>
                          <span className="doc-item-date">{edu.year}</span>
                        </div>
                        <div className="doc-item-subtitle">{edu.university}</div>
                      </div>
                    ))}
                  </div>
                )}

                {skills && (
                  <div className="doc-section">
                    <div className="doc-section-title">Skills</div>
                    <div className="doc-skills">{skills}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="download-bar">
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Ready to compile?</h3>
                <p>Generate your standard .tex class file</p>
              </div>
              <button
                className="btn btn-primary pulse"
                onClick={handleDownloadLatex}
                style={{ fontSize: '1rem', padding: '1rem 2rem' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Download LaTeX
              </button>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
