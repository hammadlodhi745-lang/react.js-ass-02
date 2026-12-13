import './Services.css'

const services = [
  {
    number: '01',
    title: 'Frontend development',
    text: 'Thoughtful, interactive interfaces built with React and reusable components.',
    mark: '</>',
  },
  {
    number: '02',
    title: 'Responsive web design',
    text: 'Layouts that adapt with care to phones, tablets and larger screens.',
    mark: '↔',
  },
  {
    number: '03',
    title: 'Web experiences',
    text: 'Clear, approachable pages that help people find their way around.',
    mark: '✳',
  },
]

export default function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="services-heading">
          <div>
            <span className="eyebrow">04 / Ways I can help</span>
            <h2 className="section-title">Good work starts<br />with good basics.</h2>
          </div>
          <p>From first layout to the final responsive detail, I care about how it works and how it feels.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span>{service.number}</span>
                <span className="service-mark" aria-hidden="true">{service.mark}</span>
              </div>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <a href="#contact" aria-label={`Discuss ${service.title}`}>
                Let&apos;s talk <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
