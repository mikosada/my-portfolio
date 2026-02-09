import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10 ">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              Miko
            </span>
            <span className="text-gradient opacity-0 ml-2 animate-fade-in-delay-2">
              {" "}
              Sadamitha
            </span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl font-medium mx-auto opacity-0 animate-fade-in-delay-3">
            Software Engineer with 2+ years of experience building production
            web systems using JavaScript, TypeScript, Node.js, and
            React/Next.js. Strong in codebase analysis, problem-solving, and
            delivering clear, reliable solutions.
          </p>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-foreground/80 mb-2"> Scroll </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};

export default Hero;
