import { useScrollFade } from '../hooks/useScrollFade'
import './KeywordBanner.css'

const KEYWORDS = ['[Keyword]', '[Keyword]', '[Keyword]', '[Keyword]', '[Keyword]']

const KeywordBanner = () => {
  const { ref, style } = useScrollFade()

  return (
    <section className="keyword-banner" ref={ref} style={style}>
      <ul className="dot-list keyword-banner-list">
        {KEYWORDS.map((keyword, i) => (
          <li key={`${keyword}-${i}`}>{keyword}</li>
        ))}
      </ul>
    </section>
  )
}

export default KeywordBanner
