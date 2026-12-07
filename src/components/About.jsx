
import { useEffect, useRef, useState } from "react";

function About() {
  const aboutRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="sobre" ref={aboutRef}>
      <div className={`about-container ${isVisible ? "about-visible" : ""}`}>

        <div className="section-label">
          // sobre
        </div>

        <div className="about-header">
          <h2>
            Um dev movido
            <br />
            <span>pela curiosidade.</span>
          </h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <p>
              Meu nome é <strong>Eduardo Muniz Silva Araujo</strong> e sou estudante de <strong>Ciências da Computação na UTFPR</strong>, campus Campo Mourão — Universidade Tecnológica Federal do Paraná, com conclusão prevista para <strong>2028/2.</strong>
            </p>

            <p>
              O que me define como dev não é a grade curricular — é a capacidade de sentar diante de uma tela, deparar com algo que nunca vi antes e não parar até entender. A maioria dos projetos que construí nasceu antes de qualquer disciplina da faculdade me ensinar sobre o assunto. Aprendi porque quis, não porque era obrigação.
            </p>

            <p>
              Tenho uma relação de amor com o front-end: a intersecção entre lógica e estética, entre código e experiência. Me motiva construir interfaces que as pessoas realmente queiram usar — bonitas, rápidas e com propósito.
            </p>
          </div>

          <div className="about-cards">

            <div className="about-card">
              <span className="about-card-icon">🚀</span>
              <div className="about-card-content">
                <h3>Autoaprendizado</h3>
                <p>
                  Construí projetos do zero só com internet, documentação e muita teimosia.
                </p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-card-icon">💡</span>
              <div className="about-card-content">
                <h3>Criatividade</h3>
                <p>
                  Cada projeto começa com uma pergunta: "e se a gente fizer diferente?"
                </p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-card-icon">🎯</span>
              <div className="about-card-content">
                <h3>Ambição</h3>
                <p>
                  Estou só no começo. Quero muito mais — projetos maiores, impacto real.
                </p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-card-icon">⚡</span>
              <div className="about-card-content">
                <h3>Consistência</h3>
                <p>
                  Nunca parei. Seja para aprender uma biblioteca nova ou refatorar algo velho.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
