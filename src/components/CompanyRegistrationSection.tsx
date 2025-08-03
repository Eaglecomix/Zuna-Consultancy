import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building, Globe, Shield } from "lucide-react";

const CompanyRegistrationSection = () => {
  const registrationTypes = [
    {
      icon: Building,
      title: "Mainland Company Formation",
      description: "Establish your business in Dubai Mainland with full UAE market access and no restrictions on business activities.",
      features: [
        "100% ownership for UAE nationals",
        "No currency restrictions",
        "Direct access to UAE market",
        "Government contracts eligible"
      ],
      popular: false
    },
    {
      icon: Globe,
      title: "Free Zone Company Formation",
      description: "Set up in Dubai's specialized free zones with 100% foreign ownership and tax benefits.",
      features: [
        "100% foreign ownership",
        "0% corporate tax",
        "No import/export duties",
        "Full profit repatriation"
      ],
      popular: true
    },
    {
      icon: Shield,
      title: "Offshore Company Formation",
      description: "Offshore company setup for international business operations with maximum privacy and flexibility.",
      features: [
        "Asset protection",
        "Tax optimization",
        "International banking",
        "Confidentiality guaranteed"
      ],
      popular: false
    }
  ];

  return (
    <section id="company-registration" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Company <span className="text-primary">Registration</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose the right business structure for your needs. We offer comprehensive company formation 
            services across all major business jurisdictions in the UAE.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {registrationTypes.map((type, index) => (
            <Card key={index} className={`relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md ${type.popular ? 'ring-2 ring-primary' : ''}`}>
              {type.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardContent className="p-8">
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <type.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">{type.title}</h3>
                <p className="text-muted-foreground mb-6 text-center leading-relaxed">{type.description}</p>
                
                <div className="space-y-3">
                  {type.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyRegistrationSection;