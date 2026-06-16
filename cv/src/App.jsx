import './App.css';

/* ============================================================
   CV DATA — All personal info is centralised here for easy edits
   ============================================================ */
const CV_DATA = {
  name: 'Varanasi Sai Charan',
  title: 'Tech Enthusiast',
  tagline:
    'A passionate B.Tech CSE (AIML) student at KL University with a strong foundation in software development, eager to build real-world solutions and continuously evolve as a developer.',

  personal: {
    address: 'Visakhapatnam, Andhra Pradesh, India',
    phone: '+91 8179150XXX',
    email: 'varanasi.saicharan21@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sai-charan-varanasi-362858390/',
    github: 'https://github.com/SaiCharanVaranasi21',
  },

  languages: [
    { name: 'Telugu', level: 5 },
    { name: 'English', level: 4 },
    { name: 'Hindi', level: 3 },
  ],

  interests: ['Coding', 'Problem Solving', 'Open Source', 'AI & ML', 'Tech Blogs'],

  skills: [
    { name: 'Java', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'JavaScript', level: 78 },
    { name: 'React', level: 70 },
    { name: 'C', level: 72 },
    { name: 'DBMS / SQL', level: 68 },
    { name: 'Docker', level: 55 },
  ],

  education: [
    {
      degree: 'B.Tech – CSE (AIML Specialisation)',
      institution: 'KL University, Vijayawada',
      duration: '2025 – Present',
      detail: '1st Year | CGPA: 9.5 / 10 | Specialisation in Artificial Intelligence & Machine Learning',
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'FIITJEE Junior College',
      duration: '2023 – 2025',
      detail: 'Score: 87.3%',
    },
    {
      degree: 'SSC – 10th Class',
      institution: 'Sri Chaitanya EM School',
      duration: 'Completed 2023',
      detail: 'Score: 92.5%',
    },
  ],

  projects: [
    {
      name: 'Donation Website',
      tech: 'React · CSS · Node.js',
      description:
        'A web platform enabling users to discover causes and make online donations with a clean, intuitive UI.',
      link: 'https://github.com/SaiCharanVaranasi21',
    },
    {
      name: 'React Features Showcase',
      tech: 'React · JavaScript · Hooks',
      description:
        'An interactive demo app demonstrating core React concepts — hooks, context, routing, and component patterns.',
      link: 'https://github.com/SaiCharanVaranasi21',
    },
    {
      name: 'Expense Tracking Manager',
      tech: 'React · LocalStorage · CSS',
      description:
        'A personal finance tool to log, categorise, and visualise daily expenses with real-time summaries.',
      link: 'https://github.com/SaiCharanVaranasi21',
    },
    {
      name: 'Code Metrics Analyser',
      tech: 'Python · AST · CLI',
      description:
        'A CLI tool that statically analyses source code and reports quality metrics like complexity and duplication.',
      link: 'https://github.com/SaiCharanVaranasi21',
    },
    {
      name: 'Transportation Manager',
      tech: 'Java · DBMS · SQL',
      description:
        'A desktop system to manage vehicle fleets, routes, and schedules with a relational database backend.',
      link: 'https://github.com/SaiCharanVaranasi21',
    },
    {
      name: 'Drone Delivery Assistant',
      tech: 'Python · AI Algorithms · Docker',
      description:
        'An intelligent assistant for optimising drone delivery paths using AI-based route planning algorithms.',
      link: 'https://github.com/SaiCharanVaranasi21',
    },
  ],
};

/* ============================================================
   STAR RATING — renders filled/empty stars for language levels
   ============================================================ */
function StarRating({ level, max = 5 }) {
  return (
    <span className="stars" aria-label={`${level} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < level ? 'star filled' : 'star empty'}>
          ★
        </span>
      ))}
    </span>
  );
}

/* ============================================================
   SKILL BAR — animated progress bar for technical skills
   ============================================================ */
function SkillBar({ name, level }) {
  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{ width: `${level}%` }}
          role="progressbar"
          aria-valuenow={level}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

/* ============================================================
   SECTION HEADING — reusable heading with icon for right panel
   ============================================================ */
function SectionHeading({ icon, title }) {
  return (
    <div className="section-heading">
      <span className="section-icon">{icon}</span>
      <h2>{title}</h2>
      <div className="heading-line" />
    </div>
  );
}

/* ============================================================
   MAIN APP COMPONENT
   ============================================================ */
function App() {
  const { name, title, tagline, personal, languages, interests, skills, education, projects } = CV_DATA;

  return (
    <div className="cv-wrapper">
      {/* ─── LEFT SIDEBAR ─────────────────────────────────── */}
      <aside className="sidebar">

        {/* Profile photo */}
        <div className="photo-wrapper">
          <img src="/profile.jpg" alt={`${name} profile`} className="profile-photo" />
        </div>

        {/* Personal Details */}
        <div className="sidebar-section">
          <h3 className="sidebar-heading">Personal Details</h3>
          <ul className="detail-list">
            <li>
              <span className="detail-icon">📍</span>
              <div>
                <label>Address</label>
                <span>{personal.address}</span>
              </div>
            </li>
            <li>
              <span className="detail-icon">📞</span>
              <div>
                <label>Phone</label>
                <span>{personal.phone}</span>
              </div>
            </li>
            <li>
              <span className="detail-icon">✉️</span>
              <div>
                <label>Email</label>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </div>
            </li>
            <li>
              <span className="detail-icon">💼</span>
              <div>
                <label>LinkedIn</label>
                <a href={personal.linkedin} target="_blank" rel="noreferrer">
                  sai-charan-varanasi
                </a>
              </div>
            </li>
            <li>
              <span className="detail-icon">🐙</span>
              <div>
                <label>GitHub</label>
                <a href={personal.github} target="_blank" rel="noreferrer">
                  SaiCharanVaranasi21
                </a>
              </div>
            </li>
          </ul>
        </div>

        {/* Interests */}
        <div className="sidebar-section">
          <h3 className="sidebar-heading">Interests</h3>
          <ul className="interests-list">
            {interests.map((item) => (
              <li key={item}>
                <span className="interest-bullet">▪</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Languages */}
        <div className="sidebar-section">
          <h3 className="sidebar-heading">Languages</h3>
          <ul className="languages-list">
            {languages.map(({ name: lang, level }) => (
              <li key={lang}>
                <span className="lang-name">{lang}</span>
                <StarRating level={level} />
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ─── RIGHT MAIN CONTENT ───────────────────────────── */}
      <main className="main-content">

        {/* Hero header */}
        <header className="cv-header">
          <h1 className="cv-name">{name}</h1>
          <p className="cv-title">{title}</p>
          <div className="header-divider" />
          <p className="cv-tagline">{tagline}</p>
        </header>

        {/* Projects */}
        <section id="projects" aria-labelledby="projects-heading">
          <SectionHeading icon="🚀" title="Projects" />
          <div className="timeline">
            {projects.map((project) => (
              <div key={project.name} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-row">
                    <h3 className="timeline-title">{project.name}</h3>
                    <a
                      href={project.link}
                      className="project-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View →
                    </a>
                  </div>
                  <span className="timeline-sub">{project.tech}</span>
                  <p className="timeline-desc">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" aria-labelledby="education-heading">
          <SectionHeading icon="🎓" title="Education & Qualifications" />
          <div className="timeline">
            {education.map((edu) => (
              <div key={edu.degree} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-row">
                    <h3 className="timeline-title">{edu.degree}</h3>
                    <span className="timeline-date">{edu.duration}</span>
                  </div>
                  <span className="timeline-sub">{edu.institution}</span>
                  <p className="timeline-desc">{edu.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" aria-labelledby="skills-heading">
          <SectionHeading icon="⚙️" title="Technical Skills" />
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
