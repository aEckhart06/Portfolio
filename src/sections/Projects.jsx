import ProjectCard from '../components/ProjectCard'
import ramanImg from '../assets/spectraguru_pipeline_architecture.png'
import aisatImg from '../assets/AISAT_architecture.png'
import unflippedImg from '../assets/unflipped_architecture_diagram.png'
import './Projects.css'

const PROJECTS = [
  {
    id: 'raman-spec',
    title: 'LLM-Grounded Extraction Pipeline for Heterogeneous Peak Assignment Data from Raman Spectroscopy Literature',
    date: 'May 2026',
    description: 'Developed a multi-stage systematic procedure for extracting, normalizing, and storing heterogeneous Raman spectroscopy peak assignment data. Collaborated with domain practitioners in the UGA department of Physics & Astronomy.',
    keywords: ['Multi-step ETL pipeline', 'Schema-constrained output', 'Raman Spectroscopy'],
    results: ['100% data fidelity preservation', '34% token reduction', "12x extraction speedup on average"],
    media: ramanImg,
    href: '/raman-spec',
  },
  {
    id: 'newsletter',
    title: 'AI Society Newsletter Automation Pipeline',
    date: 'April 2025',
    description: "Built an end-to-end automated newsletter generator that extracts, transforms, categorizes, and distributes weekly AI news to over 150 active members. It tailors newsletters' content to individual user interests to increase member traction and improve organization repute.",
    keywords: ['NLP', 'ETL Pipeline', 'Semantic Search', 'Automation'],
    results: ['~80K tokens processed/week', '>150 users engaged', '1000+ repurposed working hours'],
    media: aisatImg,
    href: '/newsletter',
  },
  {
    id: 'unflipped',
    title: 'Unflipped - 🏆 Emory Hacks 2025 Winner',
    footnote: "Flipped Classroom: Students learn new concepts at home, often through pre-recorded video lectures, and use in-class time to complete practical assignments and projects under a teacher's direct guidance.",
    date: 'May 2025',
    description: "Constructed a multi-modal agentic education tool for students that struggle adapting to a 'flipped' classroom learning experience. The project incorporates context-aware chatbot assistance, intelligent checkpointed comprehension checks, and a full-stack user interface.",
    keywords: ['Multi-modal', 'REST API', 'Full-stack development'],
    results: ['1st place in Communication in Education path', '72 hour development timeframe', 'GridFS/MongoDB for object/transcript storage'],
    media: unflippedImg,
    href: '/unflipped',
  },
]

const Projects = () => (
  <section id="projects" className="projects">
    <h2 className="section-label">Projects</h2>
    <div className="projects-list">
      {PROJECTS.map(({ id, ...project }) => (
        <ProjectCard key={id} {...project} />
      ))}
    </div>
  </section>
)

export default Projects
