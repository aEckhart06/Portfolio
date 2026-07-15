import { useScrollFade } from '../hooks/useScrollFade'
import './About.css'

const DEGREES = [
  { degree: 'Computer Science', institution: 'University of Georgia', period: 'May 2028' },
  { degree: 'Physics', institution: 'University of Georgia', period: 'May 2028' },
]

const BIO = `
    I am proud to be someone who seeks out 
    challenges rather than waiting for perfect clarity. 
    Whether learning a new domain, tackling an unfamiliar 
    problem, or working in a fast-changing environment, I approach 
    uncertainty with curiosity, structure, and a willingness to 
    iterate. I believe that mindset defines me as a candidate 
    and speaks lounder than any of my individual accomplishments ever could.
    `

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
