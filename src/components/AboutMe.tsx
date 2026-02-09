import { Code, SearchCode, Shield } from "lucide-react";

const AboutMe = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About
          <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Building Reliable Web Systems Through Clear Thinking and Clean
              Code
            </h3>

            <p className="text-foreground/80 md:mb-24 font-medium">
              I’m a Software Engineer with 2+ years of experience working on
              production web systems using JavaScript, TypeScript, Node.js, and
              React/Next.js. I enjoy working with large codebases, identifying
              logic flaws and edge cases, and building solutions that are clear,
              reliable, and maintainable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get in Touch
              </a>

              <a
                href="/CV/Miko_Sadamitha_CV.pdf"
                download
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-semibold text-lg">
                    Production Web Development
                  </h4>
                  <p className="text-primary-foreground">
                    Building reliable, production-ready web applications.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <SearchCode className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-semibold text-lg">Codebase Analysis</h4>
                  <p className="text-primary-foreground">
                    Understanding codebases and identifying logic issues and
                    edge cases.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-semibold text-lg">
                    Code Quality & Reliability
                  </h4>
                  <p className="text-primary-foreground">
                    Ensuring clean, maintainable, and stable systems that work
                    reliably in production.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
