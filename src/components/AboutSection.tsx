const AboutSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              About <span className="text-primary">Zuna Consultancy</span>
            </h2>
            
            <div className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 space-y-6 max-w-4xl mx-auto">
              <p>
                Zuna Consultancy is your trusted partner for comprehensive business solutions in Dubai and across the UAE. 
                With years of experience and deep knowledge of UAE regulations, we specialize in helping entrepreneurs 
                and companies establish and grow their presence in one of the world's most dynamic business hubs.
              </p>
              
              <p>
                Our mission is to provide expertise, efficiency, and cost-effective solutions while serving as your 
                trusted partner in business setup, compliance, and ongoing support. We handle all the complexities 
                so you can focus on what matters most - growing your business.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6 rounded-lg bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Expertise</h3>
              <p className="text-muted-foreground">Deep knowledge of UAE business regulations and procedures</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Efficiency</h3>
              <p className="text-muted-foreground">Streamlined processes for faster business setup and compliance</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Trusted Partner</h3>
              <p className="text-muted-foreground">Reliable support throughout your business journey in the UAE</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-3">Cost-Effective</h3>
              <p className="text-muted-foreground">Competitive pricing with transparent fee structure</p>
            </div>
          </div>
          
          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Businesses Registered</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">8+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Customer Support</div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;