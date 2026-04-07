export default function Portfolio() {
  const skills = {
    backend: ["Python", "Django", "FastAPI", "REST APIs", "Microservices"],
    frontend: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    cloud: ["AWS", "EC2", "S3", "Lambda", "RDS", "Jenkins", "Terraform"],
    db: ["MySQL", "PostgreSQL", "Git", "GitLab", "Postman", "Unit Testing"],
  };

  const experience = [
    {
      company: "Adecco (Client: Accenture / Rabobank)",
      role: "Software Engineer (Contract)",
      period: "Aug 2024 – Aug 2025",
      points: [
        "Built scalable backend APIs using Python and Django REST Framework.",
        "Automated data validation and processing workflows using optimized Python scripts.",
        "Worked with AWS services including EC2, S3, Lambda, and RDS for secure deployments.",
        "Supported CI/CD pipelines, debugging, and performance tuning in Agile delivery cycles.",
      ],
    },
    {
      company: "AECC Global",
      role: "Full Stack Developer",
      period: "Feb 2022 – Feb 2024",
      points: [
        "Contributed to AECC Student Portal / Study Reach B2B & B2C platform.",
        "Built serverless microservices and AWS Lambda solutions.",
        "Worked on Zoho CRM integrations, migration support, and POCs including ChatGPT, Mixpanel, and Cognito.",
        "Improved reliability through unit testing and API validation handling.",
      ],
    },
    {
      company: "Atyeti Inc",
      role: "Software Developer",
      period: "Oct 2019 – Dec 2021",
      points: [
        "Developed backend modules and REST APIs using Python and Django.",
        "Worked on requirement gathering, code reviews, bug fixing, and feature implementation.",
        "Contributed to WOVO, a worker engagement and education platform.",
      ],
    },
  ];

  const projects = [
    {
      title: "Scalable Backend API Systems",
      desc: "Designed and maintained backend APIs with authentication, validation, and production-grade architecture.",
    },
    {
      title: "Cloud & Serverless Solutions",
      desc: "Implemented AWS-based workflows using Lambda, S3, EC2, and RDS for scalable backend services.",
    },
    {
      title: "Third-Party Integrations",
      desc: "Worked with CRM, analytics, and external API integrations including Zoho, Mixpanel, and Cognito-based flows.",
    },
  ];

  return (
    <div style={{ backgroundColor: "#020617", color: "white", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 20px" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>Sreenivas Pushpala</h1>
        <p style={{ fontSize: "24px", color: "#38bdf8" }}>Python Backend / Full Stack Developer</p>
        <p style={{ marginTop: "20px", color: "#cbd5e1", lineHeight: "1.8" }}>
          Results-driven developer with 4.7+ years of experience building backend systems,
          APIs, cloud-enabled applications, and scalable web solutions.
        </p>

        <div style={{ marginTop: "30px", display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <a href="mailto:sreenivaspushpala0405@gmail.com" style={btnPrimary}>Contact Me</a>
          <a href="https://www.linkedin.com/in/srinivas-pushpala-617556257" target="_blank" style={btnOutline}>LinkedIn</a>
          <a href="https://gitlab.com/vaasuwood" target="_blank" style={btnOutline}>GitLab</a>
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Technical Skills</h2>
        <div style={gridStyle}>
          {Object.entries(skills).map(([key, values]) => (
            <div key={key} style={cardStyle}>
              <h3 style={{ textTransform: "capitalize" }}>{key}</h3>
              <div style={{ marginTop: "10px" }}>
                {values.map((item) => (
                  <span key={item} style={tagStyle}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Professional Experience</h2>
        <div style={{ display: "grid", gap: "20px" }}>
          {experience.map((job) => (
            <div key={job.company} style={cardStyle}>
              <h3>{job.role}</h3>
              <p style={{ color: "#38bdf8" }}>{job.company}</p>
              <p style={{ color: "#94a3b8" }}>{job.period}</p>
              <ul style={{ marginTop: "15px", lineHeight: "1.8" }}>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Highlighted Work</h2>
        <div style={gridStyle}>
          {projects.map((project) => (
            <div key={project.title} style={cardStyle}>
              <h3>{project.title}</h3>
              <p style={{ color: "#cbd5e1", marginTop: "10px", lineHeight: "1.8" }}>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...sectionStyle, paddingBottom: "80px" }}>
        <div style={{ ...cardStyle, textAlign: "center" }}>
          <h2 style={{ fontSize: "32px" }}>Let’s Build Something Valuable</h2>
          <p style={{ marginTop: "15px", color: "#cbd5e1", lineHeight: "1.8" }}>
            Open to Python Backend, Django, FastAPI, and Full Stack opportunities across startups, product companies, and global remote teams.
          </p>
          <a href="mailto:sreenivaspushpala0405@gmail.com" style={{ ...btnPrimary, display: "inline-block", marginTop: "20px" }}>Hire Me</a>
        </div>
      </section>
    </div>
  );
}

const sectionStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "20px 20px 50px",
};

const headingStyle = {
  fontSize: "32px",
  marginBottom: "25px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  backgroundColor: "#0f172a",
  padding: "25px",
  borderRadius: "20px",
  border: "1px solid #1e293b",
};

const tagStyle = {
  display: "inline-block",
  backgroundColor: "#1e293b",
  color: "#e2e8f0",
  padding: "8px 12px",
  borderRadius: "999px",
  margin: "5px",
  fontSize: "14px",
};

const btnPrimary = {
  backgroundColor: "#0ea5e9",
  color: "white",
  padding: "12px 20px",
  borderRadius: "12px",
  textDecoration: "none",
  fontWeight: "bold",
};

const btnOutline = {
  border: "1px solid #334155",
  color: "white",
  padding: "12px 20px",
  borderRadius: "12px",
  textDecoration: "none",
};