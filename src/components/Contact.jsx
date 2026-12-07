import { useEffect, useRef, useState } from "react";

const contacts = [
  {
    name: "GitHub",
    value: "Muniz-Z",
    image: "/images/contact/github.png",
    link: "https://github.com/Muniz-Z",
  },
  {
    name: "LinkedIn",
    value: "muniz-z",
    image: "/images/contact/linkedin.png",
    link: "https://www.linkedin.com/in/muniz-z/",
  },
  {
    name: "Instagram",
    value: "@dudu_munizs2",
    image: "/images/contact/instagram.png",
    link: "https://www.instagram.com/dudu_munizs2/",
  },
  {
    name: "E-mail",
    value: "edu_muniz11@hotmail.com",
    image: "/images/contact/email.png",
    link: "mailto:edu_muniz11@hotmail.com",
  },
  {
    name: "WhatsApp",
    value: "+55 (43) 99952-6294",
    image: "/images/contact/whatsapp.png",
    link: "https://wa.me/5543999526294",
  },
];

function Contact() {
const contactRef = useRef(null);
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  if (contactRef.current) {
    observer.observe(contactRef.current);
  }

  return () => observer.disconnect();
}, []);
  return (
    <section className="contact" id="contato" ref={contactRef}>
      <div className={`contact-container ${isVisible ? "contact-visible" : ""}`}>

        <div className="section-label">// contato</div>

        <h2 className="contact-title">
          Vamos <span>conversar</span>
        </h2>

        <p className="contact-description">
          Aberto a freelas, colaborações, projetos desafiadores
          e oportunidades de estágio. Escolha o canal que preferir.
        </p>

        <div className="contact-grid">
          {contacts.map((contact) => (
            <a
              href={contact.link}
              className="contact-card"
              key={contact.name}
              target="_blank"
              rel="noreferrer"
            >
              <div className="contact-icon">
                <img src={contact.image} alt="" />
              </div>

              <div className="contact-info">
                <h3>{contact.name}</h3>
                <p>{contact.value}</p>
              </div>
              <span className="contact-arrow">
              <span></span>
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Contact;
