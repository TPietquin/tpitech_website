import { SectionBlock } from "../components/SectionBlock";
import { Button } from "../components/Button";
import { IconMail, IconLocation, IconPhone } from "../components/Icons";

export function ContactSection({ data }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const payload = Object.fromEntries(formData.entries());
    console.log("Contact form submitted", payload);
    event.target.reset();
  };

  const hasMap =
    typeof data.mapEmbedUrl === "string" && data.mapEmbedUrl.trim().length > 0;

  return (
    <SectionBlock
      id="contact"
      eyebrow="Contact"
      title={data.title}
      intro={data.intro}
    >
      <div className="contact__grid">
        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">Nom complet</label>
            <input id="name" name="name" type="text" placeholder="Votre nom" required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="vous@email.com"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Votre demande..."
              required
            />
          </div>
          <Button type="submit" variant="primary">
            Envoyer le message
          </Button>
        </form>

        <div className="contact__details">
          <div className="card contact__card">
            <h3>Coordonnées</h3>
            <address>
              <p className="contact__line">
                <IconPhone className="contact__icon" />
                <a href={`tel:${data.phone.replace(/\s+/g, "")}`}>{data.phone}</a>
              </p>
              <p className="contact__line">
                <IconMail className="contact__icon" />
                <a href={`mailto:${data.email}`}>{data.email}</a>
              </p>
              <p className="contact__line">
                <IconLocation className="contact__icon" />
                <span>{data.address}</span>
              </p>
            </address>
          </div>

          {data.hours && data.hours.length ? (
            <div className="card contact__card">
              <h3>Horaires</h3>
              <ul className="contact__hours">
                {data.hours.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {hasMap ? (
            <div className="contact__map">
              <iframe
                title="Localisation de l'institut"
                src={data.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <p className="contact__map-fallback">
              La carte n'est pas disponible pour le moment. N'hésitez pas à nous
              contacter pour plus de détails.
            </p>
          )}
        </div>
      </div>
    </SectionBlock>
  );
}
