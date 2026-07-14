import ProfessionalDevCard from '../components/ProfessionalDevCard'
import './ProfessionalDevelopment.css'

const ROLES = [
  {
    id: 'truist',
    position: 'Data Engineer Intern',
    organization: 'Truist',
    projects: ['Legacy Data/ML Pipelines Migration', 'Internal Model Training/Serving Application Development'],
    startDate: 'May 2026',
    description: "Worked on enterprise-scale data engineering initiatives supporting the modernization of Truist's machine learning infrastructure. Contributed to cloud migration efforts involving AWS EMR, Apache Spark, Hive, and Snowflake to build scalable, production-ready data pipelines for machine learning workloads.",
    keywords: ['Python', 'Apache Spark', 'AWS EMR', 'Snowflake', 'Apache Hive', 'SQL', 'ETL', 'Distributed Systems', 'Cloud Migration', 'Data Engineering'],
    results: ['1.6 Million calls processed/month', '$175K saved annually', '50% Increased development time'],
  },
  {
    id: 'epting',
    position: 'AI Developer',
    organization: 'Epting Events',
    projects: ['Targeted Sponsor Prospect Outreach'],
    startDate: 'November 2025',
    description: 'Designed and implemented a data-driven sponsor acquisition pipeline for the Big Sky Food & Wine Festival. Engaged interest from representatives at Delta Airlines, Mercedes Benz, Aflac, Kalshi, and more.',
    keywords: ['Data Pipeline', 'Strategy execution'],
    results: ['Drove $1.1M of sponsorship revenue', 'Reduced manual outreach efforts by ~80%', 'Connected to 500+ industry decision makers'],
  },
  {
    id: 'ai-society',
    position: 'Vice President',
    organization: 'AI Society at Terry',
    projects: ['Sentiment Analysis Workshop', 'AI Agent Development Workshop', 'Introduction to OpenClaw Workshop'],
    startDate: 'January 2025',
    description: 'Organized and delivered 3 technical workshops teaching over 100 students about AI applications in public sentiment analysis and secure agent development using Google Collab and low-code automation tools. Partnered with the Director of Events to plan, budget, and execute 20+ professional and technical events, including guest lectures, workshops, networking mixers, and case competitions.',
    keywords: ['Leadership', 'Conflict Resolution'],
    results: ['3 Technical workshops hosted', '>150 active members', '1 Case competition hosted'],
  },
]

const ProfessionalDevelopment = () => (
  <section id="professional-development" className="professional-development">
    <h2 className="section-label">Professional Development</h2>
    <div className="pd-list">
      {ROLES.map(({ id, ...role }) => (
        <ProfessionalDevCard key={id} {...role} />
      ))}
    </div>
  </section>
)

export default ProfessionalDevelopment
