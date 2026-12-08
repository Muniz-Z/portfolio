import { useEffect, useRef, useState } from "react";
import FeaturedProjectCard from "./FeaturedProjectCard";


const projects = [
  {
    year: "2026",
    title: "Calçadão Digital",
    description:
      "MarketPlace desenvolvido para gerar lojas automaticamente com cadastro de loja e produto, totalmente independente.",
    technologies: [
       "HTML",
       "CSS", 
       "JavaScript",
      "TypeScript",
      "PHP",
      "REST API",
      "WordPress",
      "ACF's + Taxonomias",
    ],
    images: ["/images/Projects/calcadao/01-home.png",
      "/images/Projects/calcadao/02-openstore.png",
      "/images/Projects/calcadao/03-loja.png",
      "/images/Projects/calcadao/04-product.png",
      "/images/Projects/calcadao/05-dashboard.png"
    ],
    featured: true,
    mainFeatured: true,
    theme: "calcadao",
    link: "#",
  },

  {
    year: "2025",
    title: "ComCripto",
    description:
      "Plataforma para acompanhar o mercado de criptomoedas, consultar cotações, comparar ativos e visualizar gráficos históricos, utilizando dados da API CoinGecko.",
    technologies: [
    "HTML",
    "CSS",
    "JavaScript",
    "REST API",
    "Chart.js",
    ],
    images: ["/images/Projects/comcripto/01-dashboard.png",
    "/images/Projects/comcripto/02-compare.png", 
    "/images/Projects/comcripto/03-graphic.png",
    "/images/Projects/comcripto/04-infos.png" ],
    featured: true,
    theme: "comcripto",
    link: "https://com-cripto-backend.vercel.app/",
  },

  {
    year: "2025",
    title: "NetFake",
    description:
      "Desenvolvido para estudo, site streaming baseado no site oficial da Netflix.",
    technologies: [
        "HTML",
      "JavaScript",
      "CSS",
    ],
    images: ["/images/Projects/netfake/01-home.png",
    "/images/Projects/netfake/02-login.png",
    "/images/Projects/netfake/03-profiles.png",
    "/images/Projects/netfake/04-app.png"],
    featured: true,
    theme: "netfake",
    link: "https://netfake-bice.vercel.app/",
  },

  {
    year: "2024",
    title: "NoCabide",
    description:
      "E-commerce desenvolvido para venda de roupas femininas, com filtros, sacola e base na Morena-Rosa.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    image: ["/images/Projects/nocabide/01-home.png"],
    featured: false,
    link: "#",
  },
  {
  year: "2026",
  title: "Mood Tunes",
  description: "Aplicação web que conecta música e emoções, permitindo explorar playlists de acordo com o humor do usuário, com autenticação via Spotify.",
  technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "Spotify API", "REST API", "Figma"],
  image: ["/images/Projects/moodtunes/01-dashboard.png"],
  featured: false,
  link: "https://moodtunes-self.vercel.app/",
},
{
  year: "2024",
  title: "Garagem Porecatu",
  description: "E-commerce desenvolvido para venda e troca de carros e motos, com filtros e sequência de páginação.",
  technologies: ["HTML", "CSS", "JavaScript"],
  image: ["/images/Projects/garagemporecatu/01-filters.png"],
  featured: false,
  link: "#",
},
{
  year: "2025",
  title: "ADV Araújo & Refosco",
  description: "Projeto deenvolvido para oferta de serviços na área de direito, com cards, animações, formulários e um bom flow de visualização.",
  technologies: ["HTML", "CSS", "JavaScript"],
  image: ["/images/Projects/araujo&refosco/01-home.png"],
  featured: false,
  link: "#",
},
{
  year: "2026",
  title: "CineTrack",
  description: "Aplicação web para explorar filmes, gerenciar listas de títulos pendentes e assistidos, salvar favoritos e acompanhar estatísticas pessoais, utilizando a API do TMDB.",
  technologies: ["HTML", "CSS", "JavaScript", "REST API", "Figma"],
  image: ["/images/Projects/cinetrack/01-dashboard.png"],
  featured: false,
  link: "https://cine-track-eta.vercel.app/",
},
];

function Projects() {

  const projectsRef = useRef(null);
const [isVisible, setIsVisible] = useState(false);
const [activeFilter, setActiveFilter] = useState("Todos");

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

  if (projectsRef.current) {
    observer.observe(projectsRef.current);
  }

  return () => observer.disconnect();
}, []);
  const featuredProjects = projects.filter(
  (project) => project.featured
);

const otherProjects = projects.filter(
  (project) => !project.featured
);
const filteredProjects =
  activeFilter === "Todos"
    ? otherProjects
    : otherProjects.filter((project) =>
        project.technologies.includes(activeFilter)
      );
  return (
    <section className="projects" id="projetos" ref={projectsRef}>
      <div className={`projects-container ${isVisible ? "projects-visible" : ""}`}>

        <div className="section-label">
          // projetos
        </div>

        <h2 className="projects-title">
          O que já
          <br />
          <span>construí</span>
        </h2>

        <div className="projects-subtitle">
          destaques
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        <div className="all-projects">

          <div className="all-projects-header">

            <div className="projects-subtitle">
              Todos os Projetos
            </div>
          <div className="project-filters">

            {["Todos", "HTML", "CSS", "JavaScript", "REST API", "Figma"].map(
              (filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? "active" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              )
            )}

          </div>
          </div>
          <div className="all-projects-grid">

            {filteredProjects.map((project) => (
              <article className="small-project-card" key={project.title}>

                {/* IMAGEM */}
                <div className="small-project-image">

                  {project.image ? (
                    <img src={project.image} alt={project.title} />
                  ) : (
                    <div className="project-image-placeholder">
                      Preview do projeto
                    </div>
                  )}

                  <span className="small-project-year">
                    {project.year}
                  </span>

                  <a href={project.link} className="small-project-link">
                    Ver projeto <span>→</span>
                  </a>

                </div>

                {/* CONTEÚDO */}
                <div className="small-project-content">

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;

