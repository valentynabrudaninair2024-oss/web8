import './Hero.css'
import heroImage from '../../images/hero-image.png'

export const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__inner">
          <div className="hero__left">
            <h1 className="hero__title">Get your finances right</h1>
            <p className="hero__subtitle">Get your finances right with Accountancy Cloud. We offer the best accounting, R&D credits and CFO services for ambitious businesses who want to grow.</p>
            <p className="hero__text">Switching to us is simple</p>
            <button className="hero__button">Talk to us</button>
          </div>
          <img src={heroImage} alt="Hero image" className="hero__image" />
        </div>
      </div>
    </section>
  )
}
