import { useScrollFade } from '../hooks/useScrollFade'
import ShinyText from '../components/ShinyText'
import './Hero.css'

const KEYWORDS = ['Data Engineer', 'Software Developer', 'Atlanta, GA']

const HERO_PHOTO_SRC = "src/assets/headshot.jpg"

const Hero = () => {
  const { ref, style } = useScrollFade()

  return (
    <section className="hero">
      <div className="hero-inner" ref={ref} style={style}>
        <div className="hero-text">
          <h1 className="hero-name">Andrew Eckhart</h1>
          <h1 className="hero-tagline">
            An engineer that knows the{' '}
            <ShinyText
              text="big"
              className="hero-tagline-big"
              color="var(--accent)"
              shineColor="var(--accent-hover)"
              speed={3}
            />{' '}
            impact of the{' '}
            <ShinyText
              text="little"
              className="hero-tagline-little"
              color="var(--accent)"
              shineColor="var(--accent-hover)"
              speed={3}
            />{' '}
            details
          </h1>
          
          <ul className="dot-list hero-keywords">
            {KEYWORDS.map((keyword) => (
              <li key={keyword}>{keyword}</li>
            ))}
          </ul>
        </div>

        <div className="hero-media">
          {HERO_PHOTO_SRC ? (
            <img src={HERO_PHOTO_SRC} alt="Andrew Eckhart" className="hero-photo" />
          ) : (
            <div className="hero-photo hero-photo-placeholder" role="img" aria-label="Andrew Eckhart">
              <span>AE</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero
