import { useEffect, useState } from "react";

function FeaturedProjectCard({ project }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const images = project.images || [];

  useEffect(() => {
    if (!isHovered || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((previous) =>
        (previous + 1) % images.length
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  return (
   <a
  href={project.link !== "#" ? project.link : undefined}
  target="_blank"
  rel="noopener noreferrer"
  className={`project-card featured ${project.theme || ""}`}
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  aria-label={`Ver projeto ${project.title}`}
>

      {/* IMAGEM */}

<div className="project-image">

 {images.length > 0 ? (
  <div
    className="project-slides"
    style={{
      transform: `translateX(-${currentImage * 100}%)`,
    }}
  >
    {images.map((image, index) => (
      <div className="project-slide" key={index}>
        <img
          src={image}
          alt={`${project.title} - imagem ${index + 1}`}
        />
      </div>
    ))}
  </div>
) : (
  <div className="project-image-placeholder">
    Preview do projeto
  </div>
)}

  <span className="project-year">
    {project.year}
  </span>

  {project.mainFeatured && (
  <span className="project-featured">
    ★ destaque 
  </span>
)}

  {images.length > 1 && (
    <div className="project-dots">
      {images.map((image, index) => (
        <span
          key={index}
          className={currentImage === index ? "active" : ""}
        />
      ))}
    </div>
  )}

</div>

{/* CONTEÚDO */}

<div className="project-content">

  <h3>
    <span className="project-dot">•</span>
    {project.title}
  </h3>

  <p>{project.description}</p>

  <div className="project-technologies">
    {(project.technologies || []).map((technology) => (
  <span key={technology}>{technology}</span>
    ))}
  </div>

  <span className="project-link">
    Ver projeto <span>→</span>
  </span>

</div>

    </a>
  );
}

export default FeaturedProjectCard;