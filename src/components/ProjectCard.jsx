import { Link } from 'react-router-dom'
import { useScrollFade } from '../hooks/useScrollFade'
import './ProjectCard.css'

const ProjectCard = ({ title, date, description, keywords = [], results = [], media, href, footnote }) => {
  const { ref, style } = useScrollFade()

  return (
    <article className="project-card" ref={ref} style={style}>
      <div className="project-card-media">
        <img src={media} alt={`${title} architecture diagram`} />
      </div>

      <div className="project-card-body">
        <div className="project-card-header">
          <h3 className="project-card-title">{title}</h3>
          <span className="project-card-date">{date}</span>
        </div>

        {footnote && (
          <p className="project-card-footnote">
            <i>{footnote}</i>
          </p>
        )}

        <p className="project-card-description">{description}</p>

        <ul className="dot-list project-card-keywords">
          {keywords.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>

        <ul className="project-card-results">
          {results.map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>

        <Link to={href} className="btn-accent">Check it out</Link>
      </div>
    </article>
  )
}

export default ProjectCard
