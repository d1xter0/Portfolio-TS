import "./styles/App.css";
import { useTranslation } from "react-i18next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Agofla from "../components/Agofla";
import ProjectCard from "../components/ProjectCard";
import ActiveCareerCard from "../components/ActiveCareerCard";
//import DevTerminal from "../components/DevTerminal";
import OrbitalHero from "../components/OrbitalHero";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function App() {
  const { t } = useTranslation();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const animation = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".gsap-section");

      sections.forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 60,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.from(".skills .mq-item:not(.mq-item--dup) img", {
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: "back.out(1.7)",
        clearProps: "all",
        scrollTrigger: {
          trigger: ".skills .mq-wrap",
          start: "top 95%",
        },
      });
    });

    return () => animation.revert();
  }, []);

  return (
    <>
      <Header />

      <main>
        <section className="gsap-section" aria-label="Introduction">
          <div className="hero-layout" id="Home">
            <div className="l-read">
              <h1>{t("home.title")}</h1>
              <p>{t("home.subtitle")}</p>
              <a
                className="sociale"
                href="https://www.linkedin.com/in/ouassim-sihamda/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                </svg>
              </a>
              <a
                className="sociale"
                href="https://github.com/d1xter0"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                </svg>
              </a>
            </div>

            <div className="logo">
              <OrbitalHero />
            </div>

            <div className="r-read">
              <h2>{t("home.why_title")}</h2>
              <p>
                {t("home.why_description").split(t("home.why_link"))[0]}
                <a
                  className="try no-underline"
                  href="#Projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("Projects")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("home.why_link")}

                </a>
                {t("home.why_description").split(t("home.why_link"))[1]}
              </p>
            </div>
          </div>
        </section>

        {/* 
        <section className="gsap-section" aria-labelledby="about-heading">
          <div id="About-Me">
            <div className="line" />
            <Agofla text={t("agofla.about")} />
          </div>

          <div className="about-me">
            <DevTerminal />
            <div className="chat">
              <h2 id="about-heading">{t("about.name")}</h2>
              <p>
                {t("about.description")}
                <br />
                <br />
                {t("about.goal")}{" "}
                <a
                  className="try"
                  href="#Skills"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("Skills")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t("about.goal_link")}
                </a>
                .
              </p>
            </div>
          </div>
        </section> */}

        <section className="gsap-section" aria-labelledby="skills-heading">
          <div id="Skills">
            <div className="line" />
            <Agofla text={t("agofla.skills")} />
          </div>
          <div className="skills">
            <section>
              <div className="skills-header">
                <h2 id="skills-heading">{t("skills.title")}</h2>
                <a href="#" aria-disabled="true">
                  {t("skills.download_cv")}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="rgba(167, 139, 250, 0.9)"
                    viewBox="0 0 256 256"
                    aria-hidden="true"
                  >
                    <rect width="256" height="256" fill="none" />
                    <line
                      x1="128"
                      y1="32"
                      x2="128"
                      y2="184"
                      fill="none"
                      stroke="rgba(167, 139, 250, 0.5)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    />
                    <polyline
                      points="56 112 128 184 200 112"
                      fill="none"
                      stroke="rgba(167, 139, 250, 0.5)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    />
                    <line
                      x1="40"
                      y1="216"
                      x2="216"
                      y2="216"
                      fill="none"
                      stroke="rgba(167, 139, 250, 0.5)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    />
                  </svg>
                </a>
              </div>

              <p>
                {t("skills.description").split(t("skills.solving_link"))[0]}
                <a
                  className="try"
                  href="https://leetcode.com/u/d1xter0/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("skills.solving_link")}
                </a>
                {t("skills.description").split(t("skills.solving_link"))[1]}
              </p>

              <h3>{t("skills.constant_techs")}</h3>

              {/* Marquee 1 — constant techs, icons doubled for seamless loop */}
              <div className="mq-wrap">
                <div className="mq-track mq-track--speed1">
                  <span className="mq-item"><img src="/react-icon.svg" alt="React" /></span>
                  <span className="mq-item"><img src="/typescript-icon.svg" alt="TypeScript" /></span>
                  <span className="mq-item"><img src="/js-icon.svg" alt="JavaScript" /></span>
                  <span className="mq-item"><img src="/nodejs-icon.svg" alt="Node.js" /></span>
                  <span className="mq-item"><img src="/git-icon.svg" alt="Git" /></span>
                  <span className="mq-item"><img src="/github-icon.svg" alt="GitHub" /></span>
                  <span className="mq-item"><img src="/html5-icon.svg" alt="HTML5" /></span>
                  <span className="mq-item"><img src="/css-icon.svg" alt="CSS3" /></span>
                  {/* Duplicate set — hidden from a11y, hides on mobile */}
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/react-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/typescript-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/js-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/nodejs-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/git-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/github-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/html5-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/css-icon.svg" alt="" /></span>
                </div>
              </div>

              <h3>{t("skills.production_techs")}</h3>

              {/* Marquee 2 — production techs */}
              <div className="mq-wrap2">
                <div className="mq-track mq-track--speed2">
                  <span className="mq-item"><img src="/postgres-icon.svg" alt="PostgreSQL" /></span>
                  <span className="mq-item"><img src="/mysql-icon.svg" alt="MySQL" /></span>
                  <span className="mq-item"><img src="/tailwind-icon.svg" alt="Tailwind CSS" /></span>
                  <span className="mq-item"><img src="/figma-icon.svg" alt="Figma" /></span>
                  <span className="mq-item"><img src="/vercel.svg" alt="Vercel" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/postgres-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/mysql-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/tailwind-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/figma-icon.svg" alt="" /></span>
                  <span className="mq-item mq-item--dup" aria-hidden="true"><img src="/vercel.svg" alt="" /></span>
                </div>
              </div>
            </section>
          </div>
        </section>

        <section className="gsap-section" aria-labelledby="projects-heading">
          <div id="Projects">
            <div className="line" />
            <Agofla text={t("agofla.projects")} />
          </div>
          <div className="projects">
            <h2 id="projects-heading">{t("projects.title")}</h2>

            {(() => {
              const projectData = [
                {
                  pic: "/bendouha-shop.png",
                  title: t("projects.bendouha_title"),
                  description: t("projects.bendouha_description"),
                  techs: ["React", "Next.js", "TypeScript", "Nest.js", "PostgreSQL", "Prisma", "REST API", "TailwindCSS"],
                  links: "https://www.bendouha.com",
                },
                {
                  pic: "/ssp-studio.png",
                  title: t("projects.ssp_title"),
                  description: t("projects.ssp_description"),
                  techs: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
                  links: "https://www.sspstudio.com",
                },
                {
                  pic: "/lamsa.png",
                  title: t("projects.lamsa_title"),
                  description: t("projects.lamsa_description"),
                  techs: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
                  links: "https://lamsa-communication.vercel.app",
                },
                {
                  pic: "/mobile-art.png",
                  title: t("projects.mobile_title"),
                  description: t("projects.mobile_description"),
                  techs: ["React", "Next.js", "TypeScript", "Nest.js", "Supabase", "TypeORM", "TailwindCSS", "Render"],
                  links: "",
                },
                {
                  pic: "/cnl-toffia.png",
                  title: t("projects.cnl_title"),
                  description: t("projects.cnl_description"),
                  techs: ["React", "Next.js", "TypeScript", "TailwindCSS", "GSAP"],
                  links: "https://cnl-toffia.vercel.app",
                },
                {
                  pic: "/cnl-toffia.png",
                  title: t("projects.cnl_title"),
                  description: t("projects.cnl_description"),
                  techs: ["React", "Next.js", "TypeScript", "TailwindCSS", "GSAP"],
                  links: "https://cnl-toffia.vercel.app",
                },
                {
                  pic: "/decobees.png",
                  title: t("projects.decobees_title"),
                  description: t("projects.decobees_description"),
                  techs: ["React", "Next.js", "TypeScript", "TailwindCSS", "GSAP", "Nest.js", "Supabase", "Render"],
                  links: "https://decobees.vercel.app",
                },
              ];
              return (
                <>
                  {/* ── Desktop: 4-column grid ── */}
                  <div className="card-s">
                    {projectData.map((p) => (
                      <ProjectCard key={p.links} {...p} />
                    ))}
                  </div>

                  {/* ── Mobile: all projects stacked, no pagination ── */}
                  <div className="pc-mobile">
                    <div className="pc-mobile-stack">
                      {projectData.map((p) => (
                        <ProjectCard key={p.links} {...p} />
                      ))}
                    </div>
                  </div>
                </>
              );
            })()}

            <div className="cent">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/d1xter0"
              >
                <button>
                  <img
                    className="pro-img"
                    src="/green-github-icon.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  {t("projects.explore_github")}
                  <img
                    className="arrow-img"
                    alt=""
                    aria-hidden="true"
                    src="green-arrow-right.svg"
                  />
                </button>
              </a>
            </div>
          </div>
        </section>

        <section className="gsap-section" aria-labelledby="career-heading">
          <div id="Career">
            <div className="line career-line" />
            <Agofla text={t("agofla.career")} />
          </div>
          <div className="career" id="Career">
            <h2 id="career-heading">{t("career.title")}</h2>

            <div className="c-ap">
              <div className="card-wraper">
                <div className="title-wraper">
                  <h4>{t("career.professional")}</h4>
                  <p>{t("career.professional_period")}</p>
                </div>
                <ActiveCareerCard
                  title={t("career.card1_title")}
                  description={t("career.card1_description")}
                  date={t("career.card1_date")}
                />
              </div>

              <div className="card-wraper">
                <div className="title-wraper">
                  <h4>{t("career.academic")}</h4>
                  <p>{t("career.academic_period")}</p>
                </div>
                <ActiveCareerCard
                  title={t("career.card2_title")}
                  description={t("career.card2_description")}
                  date={t("career.card2_date")}
                />
                <ActiveCareerCard
                  title={t("career.card3_title")}
                  description={t("career.card3_description")}
                  date={t("career.card3_date")}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="gsap-section" aria-labelledby="contact-heading">
          <div id="Contact">
            <div className="line" />
            <Agofla text={t("agofla.contact")} />
          </div>
          <div className="contact" id="Contact">
            <div className="c-gf">
              <div className="c-gf-wraper">
                <div className="c-gf-title">
                  <h2 id="contact-heading">{t("contact.title")}</h2>
                  <p>{t("contact.subtitle")}</p>
                </div>
                <section aria-label="Contact links">
                  <a
                    href="mailto:ouassim.sihamda@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.email")}
                        <p>ouassim.sihamda@gmail.com</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                  <a
                    href="https://discord.com/users/473053118481825792"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.discord_dm")} <p>@d1xter0</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                  <a
                    href="https://api.whatsapp.com/send/?phone=213792677951"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.whatsapp")} <p>+213 792 67 79 51</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ouassim-sihamda/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.linkedin")} <p>@ouassim.sihamda</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                </section>
              </div>

              <div className="c-gf-wraper">
                <div className="c-gf-title">
                  <h2>{t("contact.follow_title")}</h2>
                  <p>{t("contact.follow_subtitle")}</p>
                </div>
                <section aria-label="Social links">
                  <a
                    href="https://www.instagram.com/wassim_sihamda/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.instagram")} <p>@wassim_sihamda</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                  <a
                    href="https://discord.gg/RrMeqv6TEh"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.discord_community")}{" "}
                        <p>{t("contact.discord_community_sub")}</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                  <a
                    href="https://github.com/d1xter0"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                      >
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.github")}
                        <p>@d1xter0</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                  <a href="https://www.fiverr.com/s/qDWYz45" aria-disabled="true">
                    <button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        <rect width="20" height="14" x="2" y="6" rx="2" />
                      </svg>
                      <div className="btn-text">
                        {t("contact.fiverr")} <p>{t("contact.fiverr_sub")}</p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                    </button>
                  </a>
                </section>
              </div>
            </div>

            <div className="time-status">
              <button disabled>
                <div className="btn-text">
                  <div className="green-wraper">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 6v6l4 2" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    <div className="clock-time">
                      {t("contact.response_time")}
                    </div>
                  </div>
                  <p>{t("contact.response_time_sub")}</p>
                </div>
              </button>
              <button disabled>
                <div className="btn-text">
                  <div className="green-wraper">
                    <div className="status-dot" aria-hidden="true" />
                    {t("contact.status")}
                  </div>
                  <p>{t("contact.status_sub")}</p>
                </div>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
