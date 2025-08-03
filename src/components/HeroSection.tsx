import { Button } from "@/components/ui/button";
import heroImage from "@/assets/dubai-skyline-hero.jpg";
import TypewriterText from "./TypewriterText";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const HeroSection = () => {
  const heroRef = useScrollAnimation();
  
  const dynamicTexts = [
    "Dubai with Ease",
    "UAE Quickly",
    "the Emirates",
    "DIFC Effortlessly"
  ];

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-700"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Multi-layer Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/80 via-navy/70 to-navy-accent/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-gold/20 to-transparent blur-xl animate-glow-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-gradient-to-br from-sapphire/15 to-transparent blur-2xl animate-pulse" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-background dark:text-foreground">
            Start Your Business in 
            <span className="block text-accent animate-glow-pulse">
              <TypewriterText 
                texts={dynamicTexts}
                speed={150}
                deleteSpeed={100}
                pauseTime={2000}
              />
            </span>
          </h1>
        </div>
        
        <div className="animate-fade-in-up delay-300">
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-background/80 dark:text-muted-foreground font-light leading-relaxed">
            Fast, reliable, and professional business setup services. 
            Get your trade license and start operating in Dubai's thriving market.
          </p>
        </div>
        
        <div className="animate-scale-in delay-500">
          <Button 
            variant="default" 
            size="lg"
            className="text-lg h-16 px-12 font-semibold bg-accent hover:bg-accent/90 text-accent-foreground transition-all duration-300 hover:scale-105 shadow-lg"
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ 
                  behavior: 'smooth',
                  block: 'start'
                });
              }
            }}
          >
            Book a Free Consultation
          </Button>
        </div>
        
        <div className="mt-16 animate-slide-in-left delay-700">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-background/70 dark:text-muted-foreground">
            <div className="flex items-center gap-3 group">
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
              <span className="group-hover:text-accent transition-colors duration-300">DED Approved</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse delay-200"></div>
              <span className="group-hover:text-primary transition-colors duration-300">Fast Turnaround</span>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-3 h-3 bg-secondary rounded-full animate-pulse delay-400"></div>
              <span className="group-hover:text-secondary-foreground transition-colors duration-300">Transparent Pricing</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-accent/80 rounded-full flex justify-center backdrop-blur-sm bg-background/10 dark:bg-background/20">
          <div className="w-1.5 h-4 bg-accent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;