function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* FOTO */}
        <div className="hero-image-area">
          <img
            src="/public/images/Hero/FotoPerfil.jpeg"
            alt="Foto de perfil"
            className="hero-image"
          />

          <div className="availability">
            <span></span>
            disponível para projetos
          </div>
        </div>

        {/* CONTEÚDO */}
        <div className="hero-content">

          <span className="hero-tag">
            &lt;eduardo.muniz /&gt;
          </span>

          <h1>
            Eduardo <span>Muniz</span>
            <br />
            Silva Araujo
          </h1>

          <h2>Front-end Developer</h2>

          <p>
            Estudante de Ciências da Computação na UTFPR — Campo
            Mourão (previsão 2028/2). A maior parte do que sei aprendi
            por conta própria — e isso é só o começo.
          </p>

          <div className="hero-buttons">
            <a href="#projetos" className="btn-primary">
              Ver projetos
            </a>

            <a href="#sobre" className="btn-secondary">
              Sobre mim
            </a>
          </div>

        </div>

      </div>

      {/* SCROLL */}
      <div className="scroll-indicator">
        <div></div>
        <span>scroll</span>
      </div>

    </section>
  );
}

export default Hero;