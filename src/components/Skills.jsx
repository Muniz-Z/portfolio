import { useEffect, useRef, useState } from "react";

const skills = [
  {
    name: "HTML & CSS",
    image: ["/public/images/skills/html.png", "/public/images/skills/css3.png"],
    color: "#e34f26",
    level: 95,
  },
  {
    name: "UX&UI",
    image: "/public/images/skills/ui.png",
    color: "#a259ff",
    level: 94,
  },
  {
    name: "TypeScript",
    image: "/public/images/skills/typescript.png",
    color: "#3178c6",
    level: 89,
  },
  {
    name: "React",
    image: "/public/images/skills/react.png",
    color: "#61dafb",
    level: 88,
  },
  {
    name: "JavaScript",
    image: "/public/images/skills/js.png",
    color: "#f7df1e",
    level: 85,
  },
  {
    name: "Figma",
    image: "/public/images/skills/figma.png",
    color: "#a259ff",
    level: 85,
  },
  {
    name: "Git",
    image: "/public/images/skills/git.png",
    color: "#f05032",
    level: 78,
  },
  {
    name: "APi'rest",
    image: "/public/images/skills/api.png",
    color: "#38bdf8",
    level: 77,
  },
  {
    name: "PHP",
    image: "/public/images/skills/php.png",
    color: "#777bb4",
    level: 72,
  },
  {
    name: "Python",
    image: "/public/images/skills/python.png",
    color: "#3776ab",
    level: 63,
  },
  {
    name: "Node.js",
    image: "/public/images/skills/nodejs.png",
    color: "#68a063",
    level: 63,
  },
  {
    name: "WordPress",
    image: "/public/images/skills/wordpress.png",
    color: "#21759b",
    level: 62,
  },
  {
    name: "SQL",
    image: "/public/images/skills/sql.png",
    color: "#00bcf2",
    level: 58,
  },
  {
    name: "C#",
    image: "/public/images/skills/c-sharp.png",
    color: "#9b4f96",
    level: 45,
  },
];

const languages = [
  {
    name: "Português",
    abbreviation: "PT",
    flag:"/public/images/flags/brazil.svg",
    level: 100,
    fluency: "Nativo",
  },
  {
    name: "Espanhol",
    abbreviation: "ES",
    flag:"/public/images/flags/spain.svg",
    level: 85,
    fluency: "Avançado",
  },
  {
    name: "Inglês",
    abbreviation: "US",
    flag:"/public/images/flags/usa.svg",
    level: 65,
    fluency: "Intermediário",
  },
  {
    name: "Alemão",
    abbreviation: "GER",
    flag:"/public/images/flags/germany.svg",
    level: 10,
    fluency: "Iniciante",
  },
];

function Skills() {

const skillsRef = useRef(null);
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

  if (skillsRef.current) {
    observer.observe(skillsRef.current);
  }

  return () => observer.disconnect();
}, []);
  return (
    <section className="skills" id="skills" ref={skillsRef}>
      <div className={`skills-container ${isVisible ? "skills-visible" : ""}`}>

        <div className="section-label">
          // habilidades
        </div>

        <div className="skills-header">
          <h2>
            Tech stack & <span>fluência</span>
          </h2>

          <p>
            Nível baseado em uso real em projetos — não em horas de
            tutorial assistidas.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill" key={skill.name}>

              <div className="skill-header">

            <div className="skill-name">
              <span
                className="skill-icon-box"
                style={{ "--skill-color": skill.color }}
              >
                {(Array.isArray(skill.image) ? skill.image : [skill.image]).map((img) => (
                  <img src={img} alt="" key={img} />
                ))}
              </span>

              <span>{skill.name}</span>
            </div>

                <span className="skill-level">
                  {skill.level}%
                </span>

              </div>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{ width: isVisible ? `${skill.level}%` : "0%" }}
                />
              </div>

            </div>
          ))}
        </div>

        {/* IDIOMAS */}

        <div className="languages">

          <div className="section-label">
            // idiomas
          </div>

          <h3 className="languages-title">
            Línguas
          </h3>

          <div className="languages-list">

            {languages.map((language) => (
              <div className="language" key={language.name}>

                <div
                  className="language-circle"
                  style={{
                        "--progress": isVisible
                       ? `${language.level * 3.6}deg`
                       : "0deg",
                      }}
                >
                  <div className="language-circle-inner">
                    {language.abbreviation}
                  </div>
                </div>

                <div className="language-name">
                {language.name}
               <img src={language.flag} alt={`Bandeira ${language.name}`} />
              </div>

                <div className="language-fluency">
                  {language.fluency}
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;