
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-inner">
        <div className="contact-content">
          <p className="eyebrow">Restons en contact</p>

          <h2>
            Un projet en tête ?
            <br />
            Construisons quelque chose ensemble.
          </h2>

          <p className="contact-description">
            Vous souhaitez échanger avec moi à propos d'un projet,
            d'une collaboration ou d'une opportunité ?
            N'hésitez pas à me contacter.
          </p>

          <a
            className="button button-light"
            href="mailto:Tekikijesser7@gmail.com"
          >
            <span>✉</span> Envoyez-moi un message
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact-decoration">
          <span>Let's</span>
          <strong>Connect.</strong>
          <span className="contact-symbol">✦</span>
        </div>
      </div>
    </section>
  )
}

export default Contact
