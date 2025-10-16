import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Eye } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import smartcareHospital from "@/assets/smartcare-hospital.png";
import uberClone from "@/assets/uber-clone.png";
import fantaWebsite from "@/assets/fanta-website.png";
import imageEnhancer from "@/assets/image-enhancer.png";
import aiChatbot from "@/assets/ai-chatbot.png";

const projects = [
  {
    title: "SmartCare Hospital",
    description: "A comprehensive healthcare website built with modern web technologies. Features responsive design, appointment booking system, emergency care services, and intuitive user interface for medical professionals and patients.",
    url: "https://medical-site-tau.vercel.app/",
    image: smartcareHospital,
    tags: ["React", "Healthcare", "Responsive Design", "UI/UX"],
    color: "primary"
  },
  {
    title: "Uber Clone",
    description: "Full-stack ride-sharing application clone with real-time features. Includes user authentication, ride booking, payment integration, and driver-passenger matching system with traffic light navigation interface.",
    url: "https://uber-clone-1-frontend.onrender.com/",
    image: uberClone,
    tags: ["MERN Stack", "Real-time", "Payment Gateway", "Geolocation"],
    color: "secondary"
  },
  {
    title: "Fanta Landing Page",
    description: "Creative and vibrant Fanta brand website showcasing modern CSS animations and interactive design. Features stunning orange gradient backgrounds, product showcase, and engaging user interactions.",
    url: "https://fanta-project-six.vercel.app/",
    image: fantaWebsite,
    tags: ["CSS Animations", "JavaScript", "Brand Design", "Interactive"],
    color: "accent"
  },
  {
    title: "AI-Powered Image Enhancer",
    description: "Advanced image enhancement application using artificial intelligence. Provides automatic image improvement, before/after comparison, noise reduction, and quality enhancement features with intuitive upload interface.",
    url: "https://ai-powered-image-enhancer-app.vercel.app/",
    image: imageEnhancer,
    tags: ["AI/ML", "Image Processing", "React", "API Integration"],
    color: "primary"
  },
  {
    title: "AI Chatbox",
    description: "Intelligent chatbot application with natural language processing capabilities. Features conversational AI, user-friendly interface, and seamless communication flow.",
    url: "https://takashi-mishra.github.io/Chatbox",
    image: aiChatbot,
    tags: ["AI/ML", "NLP", "Chat Interface", "JavaScript"],
    color: "secondary"
  }
];

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      if (headingRef.current) {
        gsap.fromTo(headingRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }

      // Animate project cards
      if (projectsRef.current) {
        const cards = projectsRef.current.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
          gsap.fromTo(card,
            { 
              y: 100, 
              opacity: 0,
              rotateY: index % 2 === 0 ? -15 : 15
            },
            {
              y: 0,
              opacity: 1,
              rotateY: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
              }
            }
          );

          // Animate project image on hover
          const image = card.querySelector('.project-image');
          if (image) {
            card.addEventListener('mouseenter', () => {
              gsap.to(image, {
                scale: 1.1,
                duration: 0.4,
                ease: "power2.out"
              });
            });
            card.addEventListener('mouseleave', () => {
              gsap.to(image, {
                scale: 1,
                duration: 0.4,
                ease: "power2.out"
              });
            });
          }
        });
      }

      // Animate CTA
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-12 sm:py-20 px-4 sm:px-6 bg-muted/20 w-full overflow-x-hidden">
      <div className="w-full max-w-7xl mx-auto">
        <div ref={headingRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Featured <span className="text-gradient-primary">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4 sm:mt-6 text-base sm:text-lg max-w-2xl mx-auto px-4">
            A showcase of my latest work demonstrating technical skills, creativity, and problem-solving abilities
          </p>
        </div>

        <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full">
          {projects.map((project, index) => (
            <Card 
              key={project.title} 
              className="w-full glass-card hover-lift group overflow-hidden project-card"
            >
              <div className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 w-full">
                {/* Project Image/Icon */}
                <div className="relative">
                  <div className={`w-full h-48 glass rounded-2xl flex items-center justify-center glow-${project.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
                    {typeof project.image === 'string' && (project.image.startsWith('🏥') || project.image.startsWith('💬')) ? (
                      <span className="text-8xl relative z-10 project-image">{project.image}</span>
                    ) : (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover relative z-10 rounded-xl project-image"
                      />
                    )}
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                      <Button variant="glass" size="lg" className="relative z-30" asChild>
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          <Eye className="w-5 h-5 mr-2" />
                          View Live
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className={`text-2xl font-bold text-gradient-${project.color} mb-2 group-hover:scale-105 transition-transform`}>
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge 
                        key={tag} 
                        variant="outline" 
                        className={`border-${project.color}/30 text-${project.color} hover:bg-${project.color}/10 transition-colors`}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button 
                      variant={project.color === 'primary' ? 'default' : project.color === 'secondary' ? 'secondary' : 'accent'} 
                      size="sm" 
                      className="flex-1 group/btn"
                      asChild
                    >
                      <a href={project.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                        Live Demo
                      </a>
                    </Button>
                    
                    <Button variant="outline" size="sm" className="group/btn" asChild>
                      <a href="https://github.com/takashi-mishra" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                        Source
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div ref={ctaRef} className="text-center mt-12 sm:mt-16 w-full">
          <Card className="glass-card hover-lift p-4 sm:p-6 md:p-8 w-full max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gradient-primary mb-4">
              Interested in collaborating?
            </h3>
            <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                Get In Touch
              </a>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;