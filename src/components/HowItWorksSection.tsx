import { Calendar, FileUp, Award } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Calendar,
      number: "01",
      title: "Schedule Call",
      description: "Book a free consultation with our Dubai business experts to discuss your requirements and get personalized advice."
    },
    {
      icon: FileUp,
      number: "02", 
      title: "Submit Docs",
      description: "Provide necessary documents and information. We'll handle all paperwork preparation and government submissions."
    },
    {
      icon: Award,
      number: "03",
      title: "Get License",
      description: "Receive your approved trade license and start operating your business legally in Dubai within days."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/10 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How It <span className="text-accent">Works</span>
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Simple, straightforward process to get your business registered in Dubai quickly and efficiently.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative group">
              <div className="relative z-10 hover-scale">
                {/* Enhanced Card Background */}
                <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 transition-all duration-300 group-hover:bg-white/10 group-hover:border-accent/30 group-hover:shadow-xl group-hover:shadow-accent/10">
                  {/* Step Number with Glow */}
                  <div className="relative mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent to-accent/80 text-accent-foreground text-xl font-bold rounded-full shadow-lg shadow-accent/20 group-hover:shadow-accent/40 transition-all duration-300">
                      {step.number}
                    </div>
                    <div className="absolute inset-0 w-16 h-16 bg-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 mx-auto"></div>
                  </div>
                  
                  {/* Enhanced Icon Container */}
                  <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl flex items-center justify-center border border-accent/20 shadow-lg group-hover:border-accent/40 transition-all duration-300 group-hover:scale-110">
                      <step.icon className="w-10 h-10 text-accent drop-shadow-sm" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-primary-foreground group-hover:text-accent transition-colors duration-300">{step.title}</h3>
                  <p className="text-primary-foreground/70 leading-relaxed group-hover:text-primary-foreground/90 transition-colors duration-300">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-block bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <p className="text-accent font-medium text-lg mb-4">Ready to get started?</p>
            <div className="inline-flex items-center space-x-2 text-sm text-primary-foreground/70">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span>Average setup time: 3-5 business days</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;