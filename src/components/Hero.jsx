import heroImage from '../assets/hero.png'

function Hero({ name, job, description }) {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Bonjour, je suis</p>
        <h1>{name}</h1>
        <h2>{job}</h2>
        <p className="hero-description">{description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Voir mes projets</a>
          <a className="button button-secondary" href="#contact">Me contacter</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit" />
        <img src={heroImage} alt="Illustration représentant le profil de Jihen" />
      </div>
    </section>
  )
}

export default Hero
