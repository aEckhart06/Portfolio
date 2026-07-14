import { useScrollFade } from '../hooks/useScrollFade'
import './About.css'

const DEGREES = [
  { degree: '[Degree — TBD]', institution: '[Institution — TBD]', period: '[Years — TBD]' },
]

const BIO = '[Placeholder — 4-6 sentences on community contributions and aspirations to be added.]'

const About = () => {
  const { ref, style } = useScrollFade()

  return (
    <section id="about" className="about">
      <div className="about-inner" ref={ref} style={style}>
        <h2 className="section-label">About</h2>

        <ul className="about-degrees">
          {DEGREES.map(({ degree, institution, period }) => (
            <li key={degree}>
              <span className="about-degree-name">{degree}</span>
              <span className="about-degree-meta">{institution} · {period}</span>
            </li>
          ))}
        </ul>

        <p className="about-bio">{BIO}</p>
      </div>
    </section>
  )
}

export default About
