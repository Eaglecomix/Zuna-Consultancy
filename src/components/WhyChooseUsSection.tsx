import { CheckCircle, Clock, Shield, DollarSign, Users, Award } from "lucide-react";

const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Users,
      title: "Dubai-Based Experts",
      description: "Local team with deep knowledge of UAE business regulations and procedures."
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description: "No hidden fees. Clear, upfront pricing for all our services with detailed breakdown."
    },
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Quick processing times. Most licenses approved within 3-5 business days."
    },
    {
      icon: Award,
      title: "DED Approved Processes",
      description: "All our procedures are officially approved by Dubai Economic Department."
    },
    {
      icon: Shield,
      title: "100% Legal Compliance",
      description: "Ensure full compliance with UAE laws and regulations for your business."
    },
    {
      icon: CheckCircle,
      title: "End-to-End Support",
      description: "Complete assistance from initial consultation to final license approval."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
            Why Choose <span className="text-gold">Zuna Consultancy</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our professional, reliable, and efficient business setup services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4 p-6 rounded-xl hover:bg-secondary/50 transition-colors duration-300">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gold rounded-lg flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-navy" />
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-navy mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;