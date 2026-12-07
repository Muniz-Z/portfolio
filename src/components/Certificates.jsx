import { useEffect, useRef, useState } from "react";

function Certificates() {
  const certificatesRef = useRef(null);
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    },
    { threshold: 0.15 }
  );

  if (certificatesRef.current) {
    observer.observe(certificatesRef.current);
  }

  return () => observer.disconnect();
}, []);
  const certificates = [
    {
      logo: "/public/images/certificates/Curso_em_Video.png",
      category: "Front-end",
      title: "HTML5 & CSS3 [5/5 Módulos]",
      institution: "Curso em Vídeo",
      date: "Jun 2024",
      color: "green",
    },
    {
      logo: "/public/images/certificates/Curso_em_Video.png",
      category: "Lógica",
      title: "JavaScript",
      institution: "Curso em Vídeo",
      date: "Jul 2024",
      color: "green",
    },
    {
      logo: "/public/images/certificates/UTFPR.png",
      category: "Lógica",
      title: "Aplicação de Paralelismo Em Python, C++ e Julia",
      institution: "Universidade Tecnológica Federal do Paraná",
      date: "Set 2026",
      color: "purple",
    },
    {
      logo: "/public/images/certificates/Hastag_Treinamentos.jpg",
      category: "Back-end",
      title: "Python",
      institution: "Hastag Treinamentos",
      date : "Jun 2024",
      color: "yellow",
    },
  ];

  return (
    <section className="certificates" id="certificados" ref={certificatesRef}>
      <div className={`certificates-container ${isVisible ? "certificates-visible" : ""}`}>

        <div className="section-label">
          // certificados
        </div>

        <div className="certificates-header">
          <h2>
            Aprendizado <span>comprovado</span>
          </h2>

          <p>
            Estudei por conta própria muito antes da faculdade me ensinar —
            esses são alguns registros disso.
          </p>
        </div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <article className="certificate-card" key={index}>

              <div className="certificate-top">
                <div className="certificate-icon">
                <img src={certificate.logo}
                alt={`Logo ${certificate.institution}`}
                />
                </div>

                <span className={`certificate-category ${certificate.color}`}>
                  {certificate.category}
                </span>
              </div>

              <div className="certificate-info">
              <h3>{certificate.title}</h3>

              <p>{certificate.institution}</p>

              <div className="certificate-footer">
                {certificate.date && (
                  <span className="certificate-date">
                    {certificate.date}
                  </span>
                )}

                <span className={`certificate-credential ${certificate.color}`}>
                  Ver credenciais ↗
                </span>
              </div>
            </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certificates;
