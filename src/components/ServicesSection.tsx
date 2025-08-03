import { 
  Building2, FileText, UserCheck, RefreshCw, ClipboardCheck, 
  Banknote, Calculator, Receipt, Shield, Heart, 
  Laptop, Scale, Award, Car, CreditCard 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ServicesSection = () => {
  const serviceCategories = [
    {
      title: "Essential Services",
      description: "Core business services to keep your company running smoothly",
      services: [
        {
          icon: Banknote,
          title: "Bank Account Opening UAE",
          description: "Professional assistance with UAE bank account opening for your business"
        },
        {
          icon: Calculator,
          title: "Accounting Services",
          description: "Complete bookkeeping and financial management solutions"
        },
        {
          icon: Receipt,
          title: "VAT Services",
          description: "VAT registration, filing, and compliance management"
        },
        {
          icon: Shield,
          title: "Compliance Services",
          description: "Regulatory compliance and legal requirement management"
        },
        {
          icon: Heart,
          title: "Health Services",
          description: "Employee health insurance and medical compliance"
        }
      ]
    },
    {
      title: "Operational Services",
      description: "Technical and legal support for your business operations",
      services: [
        {
          icon: Laptop,
          title: "IT Services",
          description: "Technology solutions and digital infrastructure setup"
        },
        {
          icon: Scale,
          title: "Legal Services",
          description: "Legal consultation and documentation services"
        }
      ]
    },
    {
      title: "Support & Government Services",
      description: "Government relations and specialized support services",
      services: [
        {
          icon: Award,
          title: "Golden Visa UAE",
          description: "Long-term residency visa processing and application"
        },
        {
          icon: FileText,
          title: "PRO Services",
          description: "Complete PRO services including visas, tax, payroll, and HR"
        },
        {
          icon: Car,
          title: "RTA Approval & Vehicle Services",
          description: "Vehicle passing, inspection, and license renewal services"
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Complete business solutions from company formation to ongoing compliance. 
            We handle everything so you can focus on growing your business.
          </p>
        </div>
        
        <div className="space-y-16">
          {serviceCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-8">
              <div className="text-center">
                <Badge variant="outline" className="mb-4 text-sm px-4 py-2">
                  {category.title}
                </Badge>
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {category.title}
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {category.description}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, serviceIndex) => (
                  <Card key={serviceIndex} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md">
                    <CardContent className="p-6 text-center">
                      <div className="mb-4 flex justify-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <service.icon className="w-6 h-6 text-primary-foreground" />
                        </div>
                      </div>
                      
                      <h4 className="text-lg font-semibold text-foreground mb-3">{service.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;