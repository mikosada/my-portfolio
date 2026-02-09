import { ExternalLink, Github, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Secure Life Indonesia",
    description:
      "Built the website with WordPress, handled hosting configuration, and improved performance and SEO for better visibility.",
    image: "/public/portfolio/portfolio1.png",
    tags: ["Wordpress", "PHP", "SEO", "Hosting", "Elementor"],
    demoUrl: "https://securelifeidn.com/",
    githubUrl: "",
  },
  {
    id: 2,
    title: "Tiket.com (Final Bootcamp Project)",
    description:
      "Developed a tiket.com–inspired web application using Next.js, Express.js, MySQL, and Prisma ORM, focusing on full-stack integration and core booking features.",
    image: "/public/portfolio/portfolio2.png",
    tags: ["Next.js", "Node.js", "Express.js", "MySQL", "PrismaDB"],
    demoUrl: "",
    githubUrl: "https://github.com/mikosada/mini-project-1",
  },
  {
    id: 3,
    title: "Netflix Clone (Personal Project)",
    description:
      "A Netflix-inspired web application built using modern web technologies, replicating core streaming features and UI through data extraction and integration from public sources.",
    image: "/public/portfolio/portfolio4.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    demoUrl: "",
    githubUrl: "https://github.com/mikosada/movie-project",
  },
  {
    id: 4,
    title: "Fruit Day Indonesia",
    description:
      "One of my earliest web projects, built using HTML, CSS, and JavaScript, focused on learning core web fundamentals and integrating data from public APIs.",
    image: "/public/portfolio/portfolio3.png",
    tags: ["HTML", "CSS", "JavaScript", "Public APIs"],
    demoUrl: "",
    githubUrl: "https://github.com/mikosada/movie-project",
  },
  {
    id: 5,
    title: "Google Flight (Clone)",
    description:
      "A flight search web application inspired by Google Flights, built with React (Vite), focusing on search, filtering, and responsive UI.",
    image: "/public/portfolio/portfolio5.png",
    tags: ["React", "Node.js", "TypeScript", "Flight API"],
    demoUrl: "",
    githubUrl: "https://github.com/mikosada/movie-project",
  },
];

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto font-medium">
          All projects built to explore real-world engineering challenges,
          design decisions, and production-ready practices.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col h-full">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-950/20 border border-blue-950">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="mt-auto flex space-x-3">
                  <a
                    href={project.demoUrl}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/mikosada"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Go to My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
