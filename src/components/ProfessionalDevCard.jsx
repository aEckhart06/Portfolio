import { useScrollFade } from '../hooks/useScrollFade'
import './ProfessionalDevCard.css'

const ProfessionalDevCard = ({ position, organization, projects = [], startDate, description, keywords = [], results = [], href = '#' }) => {
  const { ref, style } = useScrollFade()

  return (
    <article className="pd-card" ref={ref} style={style}>
      <div className="pd-card-body">
        <span className="pd-card-date">{startDate}</span>
        <h3 className="pd-card-position">
          {position} <span className="pd-card-org">· {organization}</span>
        </h3>
        <p className="pd-card-projects">{projects.join(' · ')}</p>
        <p className="pd-card-description">{description}</p>

        <ul className="dot-list pd-card-keywords">
          {keywords.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>

        <ul className="pd-card-results">
          {results.map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>

        <a href={href} className="btn-accent">Check it out</a>
      </div>

      <div className="pd-card-media">
        <div className="pd-card-media-placeholder" role="img" aria-label={`${organization} placeholder`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 3a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v3h20V8a2 2 0 0 0-2-2h-3V5a2 2 0 0 0-2-2H9Zm0 2h6v1H9V5ZM2 12v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7H2Z" />
          </svg>
        </div>
      </div>
    </article>
  )
}

export default ProfessionalDevCard
