import { Mail, Phone, Linkedin, Instagram, Github } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto font-medium">
          Feel free to reach out. I'm always open to discussing new
          opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            <div className="space-y-6 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10 mr-6">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div className="flex flex-col items-start">
                  <h4 className="font-medium">Email</h4>
                  <a
                    href="mailto:mikosadamitha@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    mikosadamitha@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10 mr-6">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div className="flex flex-col items-start">
                  <h4 className="font-medium">Phone</h4>
                  <a
                    href="tel:+6287885481732"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    +62 878 8548 1732
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="">
            <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
            <div className="flex space-x-6 justify-center">
              <a href="https://linkedin.com/in/miko-sadamitha" className="">
                <Linkedin size={32} />
              </a>
              <a href="https://www.instagram.com/miko_sada/" className="">
                <Instagram size={32} />
              </a>
              <a href="https://github.com/mikosada/" className="">
                <Github size={32} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
